<?php

namespace App\Jobs;

use App\Domain\Catalog\Actions\SendCampaignAction;
use App\Domain\Catalog\Models\Campaign;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendCampaignJob implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [10, 60, 300];

    public function __construct(public readonly int $campaignId) {}

    public function handle(SendCampaignAction $sendCampaignAction): void
    {
        $campaign = Campaign::query()->find($this->campaignId);

        if ($campaign === null) {
            return;
        }

        $sendCampaignAction->execute($campaign);
    }
}
