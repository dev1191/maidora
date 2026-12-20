<?php

namespace App\Console\Commands;

use App\Domain\Compensation\Jobs\BackfillMissingBookingEarningsJob;
use Illuminate\Console\Command;

class BackfillBookingEarningsCommand extends Command
{
    protected $signature = 'compensation:backfill-earnings
        {--worker-id= : Backfill earnings for a specific worker profile ID}
        {--from-date= : Backfill bookings completed on or after this date (Y-m-d)}
        {--chunk-size= : Number of bookings to process per chunk (default: 100)}';

    protected $description = 'Backfill missing worker earnings for completed bookings';

    public function handle(): int
    {
        $workerId = $this->option('worker-id');
        $job = new BackfillMissingBookingEarningsJob(
            workerProfileId: $workerId !== null ? (int) $workerId : null,
            fromDate: $this->option('from-date') ?: null,
            chunkSize: (int) ($this->option('chunk-size') ?? 100),
        );

        $this->info('Starting earnings backfill job...');

        if ($this->option('worker-id')) {
            $this->info("Worker profile ID: {$this->option('worker-id')}");
        }

        if ($this->option('from-date')) {
            $this->info("From date: {$this->option('from-date')}");
        }

        dispatch($job);

        $this->info('Backfill job has been queued. Check queue workers for progress.');

        return self::SUCCESS;
    }
}
