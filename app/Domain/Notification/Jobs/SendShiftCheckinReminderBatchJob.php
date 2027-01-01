<?php

declare(strict_types=1);

namespace App\Domain\Notification\Jobs;

use App\Domain\Notification\Actions\SendMulticastPushAction;
use App\Domain\Notification\Models\NotificationTemplate;
use App\Domain\Worker\Models\WorkerProfile;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Cache;

class SendShiftCheckinReminderBatchJob implements ShouldQueue
{
    use Queueable;

    /**
     * @param  array<int, int>  $workerIds
     */
    public function __construct(
        public readonly array $workerIds,
        public readonly string $dateKey,
    ) {}

    public function handle(SendMulticastPushAction $multicastAction): void
    {
        if ($this->workerIds === []) {
            return;
        }

        $workers = WorkerProfile::query()
            ->select(['id', 'user_id'])
            ->whereIn('id', $this->workerIds)
            ->get();

        $userIds = [];
        foreach ($workers as $worker) {
            if ($worker->user_id === null) {
                continue;
            }

            if (Cache::add("shift_checkin_reminder:{$worker->id}:{$this->dateKey}", true, now()->addHours(12))) {
                $userIds[] = $worker->user_id;
            }
        }

        $template = NotificationTemplate::query()
            ->where('key', 'shift_checkin_reminder')
            ->where('is_active', true)
            ->first();

        $multicastAction->execute(
            userIds: $userIds,
            eventType: 'shift_checkin_reminder',
            title: (string) ($template?->subject ?: 'Shift Starting Soon — Check In'),
            body: (string) ($template?->body ?: 'Your shift starts soon. Please open the app and check in.'),
        );
    }
}
