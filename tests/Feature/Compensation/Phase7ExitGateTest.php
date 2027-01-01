<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Compensation\Actions\ApprovePayoutPeriodAction;
use App\Domain\Compensation\Actions\ApproveShiftAttendanceAction;
use App\Domain\Compensation\Actions\AssignCompensationPlanAction;
use App\Domain\Compensation\Actions\BuildPayoutPeriodAction;
use App\Domain\Compensation\Actions\CalculateBookingEarningAction;
use App\Domain\Compensation\Actions\OpenPayoutPeriodAction;
use App\Domain\Compensation\Actions\RebuildDailyWorkerEarningStatementAction;
use App\Domain\Compensation\Actions\RecordShiftCheckInAction;
use App\Domain\Compensation\Actions\RecordShiftCheckOutAction;
use App\Domain\Compensation\Actions\ReverseWorkerEarningEntryAction;
use App\Domain\Compensation\Jobs\ProcessPayoutJob;
use App\Domain\Compensation\Models\Payout;
use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerEarning;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Compensation\Models\WorkerPayoutAccount;
use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Compensation\Services\CompensationPlanResolver;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingStatus;
use App\Enums\CompensationModel;
use App\Enums\PayoutAccountVerificationStatus;
use App\Enums\PayoutMethod;
use App\Enums\PayoutPeriodStatus;
use App\Enums\PayoutStatus;
use App\Enums\ShiftStatus;
use App\Enums\WorkerEarningStatus;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Queue;
use Illuminate\Validation\ValidationException;
use Laravel\Sanctum\Sanctum;
use Spatie\Permission\Models\Permission;

uses(RefreshDatabase::class);

beforeEach(function (): void {
    foreach (PermissionCatalog::allPermissions() as $permission) {
        Permission::findOrCreate($permission, 'web');
    }
});

it('supports all four compensation models, effective-date plan resolution, non-overlapping assignment, and prevents double-pay', function (): void {
    $zone = ServiceZone::factory()->create(['timezone' => 'Asia/Kathmandu']);
    $admin = User::factory()->create(['email_verified_at' => now()]);
    $worker = WorkerProfile::factory()->create(['home_zone_id' => $zone->id]);

    $hourlyPlan = WorkerCompensationPlan::query()->create([
        'code' => 'HOURLY_1',
        'name' => 'Hourly Plan',
        'pay_model' => CompensationModel::Hourly,
        'currency' => 'NPR',
        'hourly_rate_minor' => 60000, // 600.00 / hr = 10.00 / min
    ]);
    $perBookingPlan = WorkerCompensationPlan::query()->create([
        'code' => 'BOOKING_1',
        'name' => 'Per Booking Plan',
        'pay_model' => CompensationModel::PerBooking,
        'currency' => 'NPR',
        'per_booking_flat_minor' => 25000,
        'per_booking_percent_bps' => 1000, // 10%
    ]);
    $perShiftPlan = WorkerCompensationPlan::query()->create([
        'code' => 'SHIFT_1',
        'name' => 'Per Shift Plan',
        'pay_model' => CompensationModel::PerShift,
        'currency' => 'NPR',
        'per_shift_flat_minor' => 120000,
    ]);
    $hybridPlan = WorkerCompensationPlan::query()->create([
        'code' => 'HYBRID_1',
        'name' => 'Hybrid Plan',
        'pay_model' => CompensationModel::Hybrid,
        'currency' => 'NPR',
        'hourly_rate_minor' => 30000,
        'per_shift_flat_minor' => 50000,
        'per_booking_flat_minor' => 10000,
        'per_booking_percent_bps' => 500, // 5%
    ]);

    $assign = app(AssignCompensationPlanAction::class);
    $assign->execute($worker, $hourlyPlan, Carbon::parse('2026-12-01'), Carbon::parse('2026-12-10'), $admin);

    // Overlapping assignment must be rejected
    expect(fn () => $assign->execute(
        $worker,
        $perBookingPlan,
        Carbon::parse('2026-12-05'),
        Carbon::parse('2026-12-15'),
        $admin,
    ))->toThrow(ValidationException::class);

    $assign->execute($worker, $perBookingPlan, Carbon::parse('2026-12-11'), Carbon::parse('2026-12-20'), $admin);
    $assign->execute($worker, $perShiftPlan, Carbon::parse('2026-12-21'), Carbon::parse('2026-12-25'), $admin);
    $assign->execute($worker, $hybridPlan, Carbon::parse('2026-12-26'), null, $admin);

    $resolver = app(CompensationPlanResolver::class);
    expect($resolver->resolveForWorker($worker, Carbon::parse('2026-12-05'))?->id)->toBe($hourlyPlan->id)
        ->and($resolver->resolveForWorker($worker, Carbon::parse('2026-12-15'))?->id)->toBe($perBookingPlan->id)
        ->and($resolver->resolveForWorker($worker, Carbon::parse('2026-12-22'))?->id)->toBe($perShiftPlan->id)
        ->and($resolver->resolveForWorker($worker, Carbon::parse('2026-12-28'))?->id)->toBe($hybridPlan->id);

    $checkIn = app(RecordShiftCheckInAction::class);
    $checkOut = app(RecordShiftCheckOutAction::class);
    $approveShift = app(ApproveShiftAttendanceAction::class);
    $calcBooking = app(CalculateBookingEarningAction::class);

    // 1) Hourly period (2026-12-02): shift pays 120 mins = 120000, booking pays null (no double-pay)
    $hourlyShift = WorkerShift::query()->create([
        'worker_profile_id' => $worker->id,
        'zone_id' => $zone->id,
        'shift_date' => '2026-12-02',
        'scheduled_start_at' => Carbon::parse('2026-12-02 09:00:00', 'Asia/Kathmandu')->utc(),
        'scheduled_end_at' => Carbon::parse('2026-12-02 12:00:00', 'Asia/Kathmandu')->utc(),
        'status' => ShiftStatus::Scheduled,
    ]);
    $checkIn->execute($hourlyShift, null, null, Carbon::parse('2026-12-02 09:00:00', 'Asia/Kathmandu')->utc());
    $hourlyShift = $checkOut->execute($hourlyShift, null, null, Carbon::parse('2026-12-02 11:00:00', 'Asia/Kathmandu')->utc(), autoApprove: false);
    expect($hourlyShift->eligible_minutes)->toBe(120);
    $approveShift->execute($hourlyShift, $admin, true);

    $hourlyShiftEntry = WorkerEarningEntry::query()->where('worker_shift_id', $hourlyShift->id)->firstOrFail();
    expect($hourlyShiftEntry->amount_minor)->toBe(120000);

    $bookingHourly = Booking::factory()->create([
        'zone_id' => $zone->id,
        'status' => BookingStatus::Completed,
        'total_amount' => 2000.00,
        'scheduled_start_at' => Carbon::parse('2026-12-02 09:30:00'),
        'scheduled_end_at' => Carbon::parse('2026-12-02 10:30:00'),
    ]);
    expect($calcBooking->execute($bookingHourly, $worker))->toBeNull();

    // 2) Per-Booking period (2026-12-12): booking pays 25000 + 10% of 200000 = 45000, shift pays null (no double-pay)
    $bookingPerBooking = Booking::factory()->create([
        'zone_id' => $zone->id,
        'status' => BookingStatus::Completed,
        'total_amount' => 2000.00,
        'scheduled_start_at' => Carbon::parse('2026-12-12 09:30:00'),
        'scheduled_end_at' => Carbon::parse('2026-12-12 10:30:00'),
    ]);
    $bookingEntry = $calcBooking->execute($bookingPerBooking, $worker);
    expect($bookingEntry?->amount_minor)->toBe(45000);

    $perBookingShift = WorkerShift::query()->create([
        'worker_profile_id' => $worker->id,
        'zone_id' => $zone->id,
        'shift_date' => '2026-12-12',
        'scheduled_start_at' => Carbon::parse('2026-12-12 09:00:00', 'Asia/Kathmandu')->utc(),
        'scheduled_end_at' => Carbon::parse('2026-12-12 12:00:00', 'Asia/Kathmandu')->utc(),
        'status' => ShiftStatus::Scheduled,
    ]);
    $checkIn->execute($perBookingShift, null, null, Carbon::parse('2026-12-12 09:00:00', 'Asia/Kathmandu')->utc());
    $perBookingShift = $checkOut->execute($perBookingShift, null, null, Carbon::parse('2026-12-12 11:00:00', 'Asia/Kathmandu')->utc(), autoApprove: false);
    $approveShift->execute($perBookingShift, $admin, true);
    expect(WorkerEarningEntry::query()->where('worker_shift_id', $perBookingShift->id)->exists())->toBeFalse();

    // 3) Per-Shift period (2026-12-22): shift pays flat 120000, booking pays null
    $perShiftShift = WorkerShift::query()->create([
        'worker_profile_id' => $worker->id,
        'zone_id' => $zone->id,
        'shift_date' => '2026-12-22',
        'scheduled_start_at' => Carbon::parse('2026-12-22 09:00:00', 'Asia/Kathmandu')->utc(),
        'scheduled_end_at' => Carbon::parse('2026-12-22 17:00:00', 'Asia/Kathmandu')->utc(),
        'status' => ShiftStatus::Scheduled,
    ]);
    $checkIn->execute($perShiftShift, null, null, Carbon::parse('2026-12-22 09:00:00', 'Asia/Kathmandu')->utc());
    $perShiftShift = $checkOut->execute($perShiftShift, null, null, Carbon::parse('2026-12-22 10:00:00', 'Asia/Kathmandu')->utc(), autoApprove: false);
    $approveShift->execute($perShiftShift, $admin, true);
    expect(WorkerEarningEntry::query()->where('worker_shift_id', $perShiftShift->id)->value('amount_minor'))->toBe(120000);

    // 4) Hybrid period (2026-12-27): shift pays 50000 + 60m*30000/60 = 80000, booking pays 10000 + 5%*100000 = 15000
    $hybridShift = WorkerShift::query()->create([
        'worker_profile_id' => $worker->id,
        'zone_id' => $zone->id,
        'shift_date' => '2026-12-27',
        'scheduled_start_at' => Carbon::parse('2026-12-27 09:00:00', 'Asia/Kathmandu')->utc(),
        'scheduled_end_at' => Carbon::parse('2026-12-27 12:00:00', 'Asia/Kathmandu')->utc(),
        'status' => ShiftStatus::Scheduled,
    ]);
    $checkIn->execute($hybridShift, null, null, Carbon::parse('2026-12-27 09:00:00', 'Asia/Kathmandu')->utc());
    $hybridShift = $checkOut->execute($hybridShift, null, null, Carbon::parse('2026-12-27 10:00:00', 'Asia/Kathmandu')->utc(), autoApprove: false);
    $approveShift->execute($hybridShift, $admin, true);
    expect(WorkerEarningEntry::query()->where('worker_shift_id', $hybridShift->id)->value('amount_minor'))->toBe(80000);

    $bookingHybrid = Booking::factory()->create([
        'zone_id' => $zone->id,
        'status' => BookingStatus::Completed,
        'total_amount' => 1000.00,
        'scheduled_start_at' => Carbon::parse('2026-12-27 10:00:00'),
        'scheduled_end_at' => Carbon::parse('2026-12-27 11:00:00'),
    ]);
    expect($calcBooking->execute($bookingHybrid, $worker)?->amount_minor)->toBe(15000);
});

it('handles payout period reservation safety, unverified account exceptions, payout processing, and earning reversals', function (): void {
    Queue::fake();

    $admin = User::factory()->create(['email_verified_at' => now()]);
    $verifiedWorker = WorkerProfile::factory()->create();
    $unverifiedWorker = WorkerProfile::factory()->create();

    WorkerPayoutAccount::query()->create([
        'worker_profile_id' => $verifiedWorker->id,
        'method' => PayoutMethod::BankTransfer,
        'provider_code' => 'NIBL',
        'account_label' => 'Primary Bank',
        'account_identifier_encrypted' => '012345678901',
        'account_last4' => '8901',
        'holder_name' => 'Verified Worker',
        'verification_status' => PayoutAccountVerificationStatus::Verified,
        'verified_by' => $admin->id,
        'verified_at' => now(),
        'is_default' => true,
        'active' => true,
    ]);

    $plan = WorkerCompensationPlan::query()->create([
        'code' => 'BOOK_FLAT',
        'name' => 'Flat Per Booking',
        'pay_model' => CompensationModel::PerBooking,
        'currency' => 'NPR',
        'per_booking_flat_minor' => 50000,
    ]);

    $assign = app(AssignCompensationPlanAction::class);
    $assign->execute($verifiedWorker, $plan, Carbon::parse('2026-12-01'));
    $assign->execute($unverifiedWorker, $plan, Carbon::parse('2026-12-01'));

    $calcBooking = app(CalculateBookingEarningAction::class);
    $b1 = Booking::factory()->create(['status' => BookingStatus::Completed, 'total_amount' => 1000.00, 'scheduled_start_at' => Carbon::parse('2026-12-03 09:00:00'), 'scheduled_end_at' => Carbon::parse('2026-12-03 10:00:00')]);
    $b2 = Booking::factory()->create(['status' => BookingStatus::Completed, 'total_amount' => 1000.00, 'scheduled_start_at' => Carbon::parse('2026-12-03 11:00:00'), 'scheduled_end_at' => Carbon::parse('2026-12-03 12:00:00')]);
    $b3 = Booking::factory()->create(['status' => BookingStatus::Completed, 'total_amount' => 1000.00, 'scheduled_start_at' => Carbon::parse('2026-12-03 13:00:00'), 'scheduled_end_at' => Carbon::parse('2026-12-03 14:00:00')]);

    $e1 = $calcBooking->execute($b1, $verifiedWorker);
    $e2 = $calcBooking->execute($b2, $verifiedWorker);
    $e3 = $calcBooking->execute($b3, $unverifiedWorker);

    // Reverse e2 before payout period build -> daily statement reflects 100000 gross, 50000 reversal, 50000 net & available
    app(ReverseWorkerEarningEntryAction::class)->execute($e2, 'Customer dispute adjustment');
    $statement = WorkerEarning::query()->where('worker_profile_id', $verifiedWorker->id)->firstOrFail();
    expect($statement->gross_minor)->toBe(100000)
        ->and($statement->reversal_minor)->toBe(50000)
        ->and($statement->net_minor)->toBe(50000)
        ->and($statement->available_minor)->toBe(50000);

    // Open and build payout period
    $period = app(OpenPayoutPeriodAction::class)->execute(
        name: 'Dec Week 1',
        periodStartDate: Carbon::parse('2026-12-01'),
        periodEndDate: Carbon::parse('2026-12-07'),
        currency: 'NPR',
    );
    $built = app(BuildPayoutPeriodAction::class)->execute($period);

    expect($built->status)->toBe(PayoutPeriodStatus::PendingApproval)
        ->and($built->total_workers)->toBe(2)
        ->and($built->exception_count)->toBe(1);

    // Rebuild guard: cannot build the same period twice
    expect(fn () => app(BuildPayoutPeriodAction::class)->execute($built))
        ->toThrow(ValidationException::class);

    // Verified worker payout is Pending; unverified worker payout is ExceptionHeld
    $verifiedPayout = Payout::query()->where('worker_profile_id', $verifiedWorker->id)->firstOrFail();
    $heldPayout = Payout::query()->where('worker_profile_id', $unverifiedWorker->id)->firstOrFail();
    expect($verifiedPayout->status)->toBe(PayoutStatus::Pending)
        ->and($verifiedPayout->net_minor)->toBe(50000)
        ->and($heldPayout->status)->toBe(PayoutStatus::ExceptionHeld);

    expect($e1->fresh()->status)->toBe(WorkerEarningStatus::Reserved)
        ->and($e3->fresh()->status)->toBe(WorkerEarningStatus::Reserved);

    // Approve & process payout
    app(ApprovePayoutPeriodAction::class)->execute($built, $admin);
    Queue::assertPushedOn('payments', ProcessPayoutJob::class);

    app(ProcessPayoutJob::class, ['payoutId' => $verifiedPayout->id])->handle(
        app(RebuildDailyWorkerEarningStatementAction::class)
    );

    expect($verifiedPayout->fresh()->status)->toBe(PayoutStatus::ExceptionHeld)
        ->and($e1->fresh()->status)->toBe(WorkerEarningStatus::Reserved);
});

it('serves worker shift/earning/payout APIs and admin compensation/payout pages', function (): void {
    $workerUser = User::factory()->create();
    $worker = WorkerProfile::factory()->create(['user_id' => $workerUser->id]);
    $shift = WorkerShift::query()->create([
        'worker_profile_id' => $worker->id,
        'shift_date' => '2026-12-04',
        'scheduled_start_at' => now()->subHours(2),
        'scheduled_end_at' => now()->addHours(6),
        'status' => ShiftStatus::Scheduled,
    ]);

    Sanctum::actingAs($workerUser);
    $this->getJson('/api/v1/worker/shifts')->assertOk()->assertJsonPath('data.0.id', $shift->id);
    $this->postJson("/api/v1/worker/shifts/{$shift->id}/check-in")->assertOk()->assertJsonPath('data.status', 'checked_in');
    $this->postJson("/api/v1/worker/shifts/{$shift->id}/check-out")->assertOk()->assertJsonPath('data.status', 'checked_out');
    $this->getJson('/api/v1/worker/earnings?from=2026-12-01&to=2026-12-31&group_by=day')
        ->assertOk()
        ->assertJsonStructure(['data' => ['daily_statements', 'entries', 'summary']]);
    $this->getJson('/api/v1/worker/earnings?from=2026-12-31&to=2026-12-01')
        ->assertUnprocessable();
    $this->getJson('/api/v1/worker/payouts')->assertOk();

    $admin = User::factory()->create(['email_verified_at' => now()]);
    $admin->givePermissionTo(['admin.access', 'compensation.manage', 'payouts.manage']);

    $this->actingAs($admin)->get('/admin/compensation-plans')->assertOk();
    $this->actingAs($admin)->get('/admin/shifts')->assertOk();
    $this->actingAs($admin)->get('/admin/earnings')->assertOk();
    $this->actingAs($admin)->get('/admin/payout-periods')->assertOk();
    $this->actingAs($admin)->get('/admin/payouts')->assertOk();
});
