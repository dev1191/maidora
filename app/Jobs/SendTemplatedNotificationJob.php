<?php

namespace App\Jobs;

use App\Domain\Notification\Actions\SendTemplatedNotificationAction;
use App\Models\User;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendTemplatedNotificationJob implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [10, 60, 300];

    /**
     * @param  array<string, scalar|null>  $data
     * @param  array<string, scalar>  $pushData
     */
    public function __construct(
        public readonly int $userId,
        public readonly string $templateKey,
        public readonly array $data = [],
        public readonly array $pushData = [],
    ) {}

    public function handle(SendTemplatedNotificationAction $sendTemplatedNotificationAction): void
    {
        $user = User::query()->find($this->userId);

        if ($user === null) {
            return;
        }

        $sendTemplatedNotificationAction->execute(
            user: $user,
            templateKey: $this->templateKey,
            data: $this->data,
            pushData: $this->pushData,
        );
    }
}
