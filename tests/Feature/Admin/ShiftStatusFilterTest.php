<?php

use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\ShiftStatus;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;

uses(RefreshDatabase::class);

it('filters shifts by status tab', function () {
    // Pin "now" to midday UTC so the configured-timezone today window is stable.
    Carbon::setTestNow(now()->setTime(12, 0));

    $admin = User::factory()->create(['email_verified_at' => now()]);
    $admin->givePermissionTo([
        Permission::findOrCreate('admin.access', 'web'),
        Permission::findOrCreate('compensation.manage', 'web'),
    ]);

    $worker = WorkerProfile::factory()->create();
    foreach (['approved', 'checked_out', 'scheduled'] as $i => $status) {
        WorkerShift::query()->create([
            'worker_profile_id' => $worker->id,
            'shift_date' => now()->toDateString(),
            'scheduled_start_at' => now(),
            'scheduled_end_at' => now()->addHours(4),
            'check_in_at' => $status === 'scheduled' ? null : now(),
            'check_out_at' => $status === 'approved' || $status === 'checked_out' ? now() : null,
            'status' => ShiftStatus::from($status),
        ]);
    }

    $this->actingAs($admin)
        ->get('/admin/shifts?filter%5Bstatus%5D=approved')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/shifts/index')
            ->where('shifts.total', 1)
            ->where('shifts.data.0.status', 'approved')
            ->where('filters.status', 'approved')
        );

    $this->actingAs($admin)
        ->get('/admin/shifts?filter%5Bstatus%5D=checked_out')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/shifts/index')
            ->where('shifts.total', 1)
            ->where('shifts.data.0.status', 'checked_out')
        );

    $this->actingAs($admin)
        ->get('/admin/shifts')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/shifts/index')
            ->where('shifts.total', 3)
            ->where('stats.total_workers', 1)
            ->where('stats.checked_in_today', 2)
            ->where('stats.checked_out_today', 2)
        );

    Carbon::setTestNow();
});

it('counts today in the configured timezone, not UTC', function () {
    // 20:00 UTC on Jan 1 is already Jan 2 in Asia/Kolkata (UTC+5:30),
    // the seeded default_timezone. Events after 18:30 UTC count as today.
    Carbon::setTestNow('2027-01-01 20:00:00');

    $admin = User::factory()->create(['email_verified_at' => now()]);
    $admin->givePermissionTo([
        Permission::findOrCreate('admin.access', 'web'),
        Permission::findOrCreate('compensation.manage', 'web'),
    ]);

    $worker = WorkerProfile::factory()->create();

    // Today in Kolkata (Jan 2): checked in 00:30 local = Jan 1 19:00 UTC.
    WorkerShift::query()->create([
        'worker_profile_id' => $worker->id,
        'shift_date' => '2027-01-01',
        'scheduled_start_at' => '2027-01-01 18:30:00',
        'scheduled_end_at' => '2027-01-02 02:30:00',
        'check_in_at' => '2027-01-01 19:00:00',
        'check_out_at' => '2027-01-01 19:30:00',
        'status' => ShiftStatus::CheckedOut,
    ]);

    // Yesterday in Kolkata (Jan 1): 15:30 local = Jan 1 10:00 UTC — not counted.
    WorkerShift::query()->create([
        'worker_profile_id' => $worker->id,
        'shift_date' => '2027-01-01',
        'scheduled_start_at' => '2027-01-01 04:00:00',
        'scheduled_end_at' => '2027-01-01 12:00:00',
        'check_in_at' => '2027-01-01 10:00:00',
        'check_out_at' => '2027-01-01 10:30:00',
        'status' => ShiftStatus::CheckedOut,
    ]);

    $this->actingAs($admin)
        ->get('/admin/shifts')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/shifts/index')
            ->where('stats.checked_in_today', 1)
            ->where('stats.checked_out_today', 1)
        );

    Carbon::setTestNow();
});
