<?php

namespace App\Domain\Notification\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property array{
 *     title?: string|null,
 *     body?: string|null,
 *     message?: string|null,
 *     data?: array<string, mixed>
 * }|null $payload
 * @property Carbon|null $delivered_at
 * @property Carbon|null $read_at
 */
class NotificationDelivery extends Model
{
    protected $fillable = [
        'user_id',
        'channel',
        'provider',
        'event_type',
        'recipient',
        'status',
        'provider_reference',
        'payload',
        'error_message',
        'delivered_at',
        'read_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'payload' => 'array',
            'delivered_at' => 'datetime',
            'read_at' => 'datetime',
        ];
    }

    /**
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeUnread(Builder $query): Builder
    {
        return $query->whereNull('read_at');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
