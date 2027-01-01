<?php

declare(strict_types=1);

namespace App\Domain\Notification\Jobs;

use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Notification\Actions\SendMulticastPushAction;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Cache;

class SendShiftCheckoutReminderBatchJob implements ShouldQueue
{
    use Queueable;

    /**
     * @param  array<int, int>  $shiftIds
     */
    public function __construct(
        public readonly array $shiftIds,
    ) {}

    public function handle(SendMulticastPushAction $multicastAction): void
    {
        if ($this->shiftIds === []) {
            return;
        }

        $shifts = WorkerShift::query()
            ->with('worker:id,user_id')
            ->whereIn('id', $this->shiftIds)
            ->get(['id', 'worker_profile_id']);

        $userIds = [];
        foreach ($shifts as $shift) {
            $userId = $shift->worker?->user_id;
            if ($userId === null) {
                continue;
            }

            if (Cache::add("shift_checkout_reminder:{$shift->id}", true, now()->addHours(24))) {
                $userIds[] = $userId;
            }
        }

        $multicastAction->execute(
            userIds: $userIds,
            eventType: 'shift_checkout_reminder',
            title: 'Shift Ended — Check Out',
            body: 'Your scheduled shift has ended. Please open the app and check out.',
        );
    }
}
