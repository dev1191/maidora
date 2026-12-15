<?php

use App\Domain\Compensation\Models\WorkerEarning;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\LedgerDirection;
use App\Enums\WorkerEarningSourceType;
use App\Enums\WorkerEarningStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Laravel\Sanctum\Sanctum;

uses(RefreshDatabase::class);

beforeEach(function (): void {
    $this->worker = WorkerProfile::factory()->create();
    Sanctum::actingAs($this->worker->user);
});

function seedEarnings(WorkerProfile $worker, array $dates): void
{
    foreach ($dates as $date => $amounts) {
        $statement = WorkerEarning::query()->create([
            'worker_profile_id' => $worker->id,
            'earning_date' => $date,
            'currency' => 'NPR',
            'gross_minor' => $amounts['gross'],
            'reversal_minor' => $amounts['reversal'],
            'net_minor' => $amounts['net'],
            'available_minor' => $amounts['available'],
            'reserved_minor' => $amounts['reserved'],
            'paid_minor' => $amounts['paid'],
            'entries_count' => $amounts['entries_count'],
        ]);

        WorkerEarningEntry::query()->create([
            'worker_profile_id' => $worker->id,
            'worker_earning_id' => $statement->id,
            'source_type' => WorkerEarningSourceType::Booking,
            'source_id' => 100 + $statement->id,
            'booking_id' => null,
            'worker_shift_id' => null,
            'compensation_plan_id' => null,
            'direction' => LedgerDirection::Credit,
            'amount_minor' => $amounts['net'],
            'currency' => 'NPR',
            'status' => WorkerEarningStatus::Available,
            'idempotency_key' => 'earning-entry-'.$statement->id,
            'policy_snapshot' => [],
            'reversed_entry_id' => null,
            'notes' => null,
            'earned_at' => Carbon::parse($date.' 10:00:00'),
        ]);
    }
}

test('worker earnings supports date-range inclusive filtering', function () {
    seedEarnings($this->worker, [
        '2026-12-01' => ['gross' => 10000, 'reversal' => 0, 'net' => 10000, 'available' => 10000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
        '2026-12-05' => ['gross' => 20000, 'reversal' => 0, 'net' => 20000, 'available' => 20000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 2],
        '2026-12-10' => ['gross' => 30000, 'reversal' => 0, 'net' => 30000, 'available' => 30000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
    ]);

    $response = $this->getJson('/api/v1/worker/earnings?from=2026-12-01&to=2026-12-05')
        ->assertOk();

    $response->assertJsonCount(2, 'data.daily_statements');
    $response->assertJsonPath('data.daily_statements.0.earning_date', '2026-12-05');
    $response->assertJsonPath('data.daily_statements.1.earning_date', '2026-12-01');
});

test('worker earnings summary totals match daily statements', function () {
    seedEarnings($this->worker, [
        '2026-12-01' => ['gross' => 10000, 'reversal' => 1000, 'net' => 9000, 'available' => 9000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
        '2026-12-02' => ['gross' => 20000, 'reversal' => 2000, 'net' => 18000, 'available' => 18000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 2],
    ]);

    $response = $this->getJson('/api/v1/worker/earnings?from=2026-12-01&to=2026-12-02')
        ->assertOk();

    $response->assertJsonPath('data.summary.gross_minor', 30000);
    $response->assertJsonPath('data.summary.net_minor', 27000);
    $response->assertJsonPath('data.summary.available_minor', 27000);
    $response->assertJsonPath('data.summary.jobs_count', 2);
    $response->assertJsonPath('data.summary.currency', 'NPR');
});

test('invalid date range returns 422', function () {
    $this->getJson('/api/v1/worker/earnings?from=2026-12-10&to=2026-12-01')
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['to']);
});

test('group_by week aggregates statements', function () {
    seedEarnings($this->worker, [
        '2026-12-01' => ['gross' => 10000, 'reversal' => 0, 'net' => 10000, 'available' => 10000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
        '2026-12-02' => ['gross' => 20000, 'reversal' => 0, 'net' => 20000, 'available' => 20000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
        '2026-12-08' => ['gross' => 30000, 'reversal' => 0, 'net' => 30000, 'available' => 30000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
    ]);

    $response = $this->getJson('/api/v1/worker/earnings?from=2026-12-01&to=2026-12-10&group_by=week')
        ->assertOk();

    $response->assertJsonCount(2, 'data.daily_statements');
    // Week 1: Dec 1 + Dec 2 = 30000 gross
    $response->assertJsonPath('data.daily_statements.0.gross_minor', 30000);
    // Week 2: Dec 8 = 30000 gross
    $response->assertJsonPath('data.daily_statements.1.gross_minor', 30000);
});

test('group_by month aggregates statements', function () {
    seedEarnings($this->worker, [
        '2026-12-01' => ['gross' => 10000, 'reversal' => 0, 'net' => 10000, 'available' => 10000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
        '2026-12-15' => ['gross' => 20000, 'reversal' => 0, 'net' => 20000, 'available' => 20000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
    ]);

    $response = $this->getJson('/api/v1/worker/earnings?from=2026-12-01&to=2026-12-31&group_by=month')
        ->assertOk();

    $response->assertJsonCount(1, 'data.daily_statements');
    $response->assertJsonPath('data.daily_statements.0.gross_minor', 30000);
    $response->assertJsonPath('data.daily_statements.0.earning_date', '2026-12-01');
});

test('per_page limits entries count', function () {
    seedEarnings($this->worker, [
        '2026-12-01' => ['gross' => 10000, 'reversal' => 0, 'net' => 10000, 'available' => 10000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
        '2026-12-02' => ['gross' => 20000, 'reversal' => 0, 'net' => 20000, 'available' => 20000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
    ]);

    $response = $this->getJson('/api/v1/worker/earnings?from=2026-12-01&to=2026-12-02&per_page=1')
        ->assertOk();

    $response->assertJsonCount(1, 'data.entries.data');
    $response->assertJsonPath('data.entries.current_page', 1);
    $response->assertJsonPath('data.entries.per_page', 1);
    $response->assertJsonPath('data.entries.total', 2);
});

test('cross-worker isolation: worker cannot see other worker earnings', function () {
    $otherWorker = WorkerProfile::factory()->create();
    seedEarnings($otherWorker, [
        '2026-12-01' => ['gross' => 99999, 'reversal' => 0, 'net' => 99999, 'available' => 99999, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
    ]);

    seedEarnings($this->worker, [
        '2026-12-01' => ['gross' => 10000, 'reversal' => 0, 'net' => 10000, 'available' => 10000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
    ]);

    $response = $this->getJson('/api/v1/worker/earnings?from=2026-12-01&to=2026-12-01')
        ->assertOk();

    $response->assertJsonCount(1, 'data.daily_statements');
    $response->assertJsonPath('data.daily_statements.0.gross_minor', 10000);
    $response->assertJsonMissing(['data.daily_statements' => ['gross_minor' => 99999]]);
});

test('date range exceeding max days returns 422', function () {
    $this->getJson('/api/v1/worker/earnings?from=2026-01-01&to=2026-12-31')
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['to']);
});

test('earnings without date range returns all data', function () {
    seedEarnings($this->worker, [
        '2026-12-01' => ['gross' => 10000, 'reversal' => 0, 'net' => 10000, 'available' => 10000, 'reserved' => 0, 'paid' => 0, 'entries_count' => 1],
    ]);

    $response = $this->getJson('/api/v1/worker/earnings')
        ->assertOk();

    $response->assertJsonCount(1, 'data.daily_statements');
    $response->assertJsonPath('data.summary.gross_minor', 10000);
});
