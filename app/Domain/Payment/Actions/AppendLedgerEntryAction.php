<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Payment\Models\LedgerEntry;
use App\Enums\LedgerDirection;
use Illuminate\Support\Str;

class AppendLedgerEntryAction
{
    /**
     * Append an immutable accounting ledger entry, idempotently by idempotency_key when provided.
     *
     * @param  array<string, mixed>  $metadata
     */
    public function execute(
        string $accountCode,
        LedgerDirection $direction,
        float|string $amount,
        string $currency,
        string $description,
        ?int $bookingId = null,
        ?int $paymentId = null,
        ?int $refundId = null,
        ?string $idempotencyKey = null,
        array $metadata = [],
    ): LedgerEntry {
        if ($idempotencyKey !== null) {
            /** @var LedgerEntry|null $existing */
            $existing = LedgerEntry::query()
                ->where('idempotency_key', $idempotencyKey)
                ->first();

            if ($existing !== null) {
                return $existing;
            }
        }

        return LedgerEntry::query()->create([
            'entry_reference' => 'LED-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
            'booking_id' => $bookingId,
            'payment_id' => $paymentId,
            'refund_id' => $refundId,
            'account_code' => $accountCode,
            'direction' => $direction,
            'amount' => number_format((float) $amount, 2, '.', ''),
            'currency' => strtoupper(trim($currency)),
            'idempotency_key' => $idempotencyKey,
            'description' => $description,
            'metadata' => $metadata !== [] ? $metadata : null,
        ]);
    }
}
