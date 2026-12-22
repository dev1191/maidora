<?php

namespace App\Jobs;

use App\Domain\Notification\Actions\SendUserPushAction;
use App\Models\User;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendUserPushJob implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [10, 60, 300];

    /**
     * @param  array<string, mixed>  $data
     */
    public function __construct(
        public readonly int $userId,
        public readonly string $eventType,
        public readonly string $title,
        public readonly string $body,
        public readonly array $data = [],
    ) {}

    public function handle(SendUserPushAction $sendUserPushAction): void
    {
        $user = User::query()->find($this->userId);

        if ($user === null) {
            return;
        }

        $sendUserPushAction->execute(
            user: $user,
            eventType: $this->eventType,
            title: $this->title,
            body: $this->body,
            data: $this->data,
        );
    }
}
