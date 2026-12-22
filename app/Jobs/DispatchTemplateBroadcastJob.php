<?php

namespace App\Jobs;

use App\Models\User;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Bus;

class DispatchTemplateBroadcastJob implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [10, 60, 300];

    /**
     * @param  array<string, scalar|null>  $data
     */
    public function __construct(
        public readonly string $templateKey,
        public readonly string $channel,
        public readonly array $data = [],
    ) {}

    public function handle(): void
    {
        $batch = Bus::batch([])
            ->name("broadcast:{$this->templateKey}")
            ->allowFailures()
            ->dispatch();

        User::query()
            ->where('status', 'active')
            ->select('id')
            ->chunkById(1000, function ($users) use ($batch): void {
                $batch->add([
                    new SendNotificationChunkJob(
                        userIds: array_values(
                            $users
                                ->map(static fn (User $user): int => (int) $user->getKey())
                                ->all(),
                        ),
                        templateKey: $this->templateKey,
                        data: $this->data,
                        channel: $this->channel,
                    ),
                ]);
            });
    }
}
