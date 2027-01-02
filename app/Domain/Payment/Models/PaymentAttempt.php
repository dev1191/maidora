<?php

namespace App\Domain\Payment\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property array<string, mixed>|null $request_payload
 * @property array<string, mixed>|null $response_payload
 */
class PaymentAttempt extends Model
{
    protected $fillable = [
        'payment_id',
        'attempt_number',
        'provider',
        'provider_order_id',
        'provider_payment_id',
        'status',
        'mode',
        'request_payload',
        'response_payload',
        'error_message',
        'failure_code',
        'failure_reason',
        'failed_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'attempt_number' => 'integer',
            'request_payload' => 'array',
            'response_payload' => 'array',
            'failed_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<Payment, $this>
     */
    public function payment(): BelongsTo
    {
        return $this->belongsTo(Payment::class);
    }
}
