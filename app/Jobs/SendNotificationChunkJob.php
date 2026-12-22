<?php

namespace App\Jobs;

use App\Domain\Notification\Actions\SendTemplatedNotificationAction;
use App\Models\User;
use Illuminate\Bus\Batchable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendNotificationChunkJob implements ShouldQueue
{
    use Batchable;
    use Queueable;

    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [10, 60, 300];

    /**
     * @param  list<int>  $userIds
     * @param  array<string, scalar|null>  $data
     */
    public function __construct(
        public readonly array $userIds,
        public readonly string $templateKey,
        public readonly array $data = [],
        string $channel = 'default',
    ) {
        $this->onQueue("notifications-{$channel}");
    }

    public function handle(SendTemplatedNotificationAction $action): void
    {
        if ($this->batch()?->cancelled()) {
            return;
        }

        User::query()
            ->whereIn('id', $this->userIds)
            ->eachById(function (User $user) use ($action): void {
                $action->execute(
                    user: $user,
                    templateKey: $this->templateKey,
                    data: array_merge(['name' => $user->name], $this->data),
                );
            }, 200);
    }
}
