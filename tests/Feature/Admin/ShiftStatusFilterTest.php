<?php

use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\ShiftStatus;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;

uses(RefreshDatabase::class);

it('filters shifts by status tab', function () {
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
});
