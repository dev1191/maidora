<?php

namespace App\Domain\ServiceExecution\Models;

use App\Domain\Booking\Models\Booking;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $booking_id
 * @property int $caller_id
 * @property int|null $counterparty_id
 * @property string $masked_number
 * @property string|null $provider_call_id
 * @property Carbon $expires_at
 * @property string $status
 * @property string|null $audit_note
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class Call extends Model
{
    protected $fillable = [
        'booking_id',
        'caller_id',
        'counterparty_id',
        'masked_number',
        'provider_call_id',
        'expires_at',
        'status',
        'audit_note',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
    ];

    /**
     * @return BelongsTo<Booking, $this>
     */
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class, 'booking_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function caller(): BelongsTo
    {
        return $this->belongsTo(User::class, 'caller_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function counterparty(): BelongsTo
    {
        return $this->belongsTo(User::class, 'counterparty_id');
    }

    public function isExpired(): bool
    {
        return $this->expires_at->isPast();
    }
}
