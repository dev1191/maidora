<?php

declare(strict_types=1);

namespace App\Domain\Compensation\Listeners;

use App\Domain\Compensation\Actions\CalculateBookingEarningAction;
use App\Domain\ServiceExecution\Events\ServiceCompleted;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class CalculateBookingEarningListener implements ShouldQueue
{
    use InteractsWithQueue;

    public string $queue = 'payments';

    public int $tries = 3;

    public int $backoff = 10;

    public function __construct(
        private readonly CalculateBookingEarningAction $calculateBookingEarning,
    ) {}

    public function handle(ServiceCompleted $event): void
    {
        $worker = $event->execution->worker;
        if ($worker === null) {
            return;
        }

        $this->calculateBookingEarning->execute($event->booking, $worker);
    }
}
