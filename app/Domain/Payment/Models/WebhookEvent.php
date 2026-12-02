<?php

namespace App\Domain\Payment\Models;

use App\Enums\WebhookEventStatus;
use Illuminate\Database\Eloquent\Model;

/**
 * @property WebhookEventStatus $status
 * @property array<string, mixed>|null $payload
 */
class WebhookEvent extends Model
{
    protected $fillable = [
        'provider',
        'provider_event_id',
        'event_type',
        'signature_valid',
        'status',
        'payload',
        'processed_at',
        'error_message',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'signature_valid' => 'boolean',
            'status' => WebhookEventStatus::class,
            'payload' => 'array',
            'processed_at' => 'datetime',
        ];
    }
}
