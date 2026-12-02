<?php

namespace App\Domain\Compensation\Jobs;

use App\Domain\Compensation\Models\Payout;
use App\Domain\Compensation\Models\PayoutReconciliation;
use App\Enums\PayoutStatus;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\DB;

class ReconcilePayoutJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * @param  array<string, mixed>  $rawPayload
     */
    public function __construct(
        public readonly int $payoutId,
        public readonly string $provider,
        public readonly string $externalReference,
        public readonly int $settledMinor,
        public readonly string $reconciliationStatus = 'settled',
        public readonly array $rawPayload = [],
        public readonly ?int $reconciledBy = null,
    ) {}

    public function handle(): void
    {
        DB::transaction(function (): void {
            $payout = Payout::query()
                ->whereKey($this->payoutId)
                ->lockForUpdate()
                ->first();

            if ($payout === null) {
                return;
            }

            PayoutReconciliation::query()->create([
                'payout_id' => $payout->id,
                'provider' => $this->provider,
                'external_reference' => $this->externalReference,
                'status' => $this->reconciliationStatus,
                'settled_minor' => $this->settledMinor,
                'raw_payload' => $this->rawPayload,
                'reconciled_at' => now(),
                'reconciled_by' => $this->reconciledBy,
            ]);

            if ($this->reconciliationStatus === 'failed') {
                $payout->update([
                    'status' => PayoutStatus::Failed,
                    'failure_reason' => 'Reconciliation reported failure.',
                ]);
            }
        });
    }
}
