<?php

namespace App\Domain\Compensation\Jobs;

use App\Domain\Booking\Models\Booking;
use App\Domain\Compensation\Actions\CalculateBookingEarningAction;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingStatus;
use App\Enums\WorkerEarningSourceType;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\DB;

class BackfillMissingBookingEarningsJob implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [10, 60, 300];

    public function __construct(
        public readonly ?int $workerProfileId = null,
        public readonly ?string $fromDate = null,
        public readonly int $chunkSize = 100,
    ) {}

    public function handle(): void
    {
        $query = Booking::query()
            ->where('status', BookingStatus::Completed)
            ->whereNotExists(function ($sub): void {
                $sub->select(DB::raw(1))
                    ->from('worker_earning_entries')
                    ->whereColumn('worker_earning_entries.source_id', 'bookings.id')
                    ->where('worker_earning_entries.source_type', WorkerEarningSourceType::Booking->value);
            });

        if ($this->workerProfileId !== null) {
            $query->whereHas('execution', function ($q): void {
                $q->where('worker_id', $this->workerProfileId);
            });
        }

        if ($this->fromDate !== null) {
            $query->whereDate('created_at', '>=', $this->fromDate);
        }

        $query->orderBy('id', 'asc');

        $query->chunk($this->chunkSize, function ($bookings): void {
            foreach ($bookings as $booking) {
                $this->backfillBooking($booking);
            }
        });
    }

    private function backfillBooking(Booking $booking): void
    {
        $execution = $booking->execution;
        if ($execution === null || $execution->worker_id === null) {
            return;
        }

        $worker = WorkerProfile::find($execution->worker_id);
        if ($worker === null) {
            return;
        }

        app(CalculateBookingEarningAction::class)->execute(
            booking: $booking,
            worker: $worker,
        );
    }
}
