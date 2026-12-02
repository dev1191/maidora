<?php

namespace App\Domain\Booking\Models;

use App\Domain\Customer\Models\UserAddress;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingQuoteStatus;
use App\Enums\BookingType;
use App\Models\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property string $id
 * @property int $customer_id
 * @property int|null $address_id
 * @property int $zone_id
 * @property BookingType $booking_type
 * @property string $currency
 * @property array<string, mixed> $items_snapshot
 * @property array<string, mixed> $pricing_snapshot
 * @property int $duration_minutes
 * @property string $subtotal
 * @property string $addons_total
 * @property string $discount_total
 * @property string $tax_total
 * @property string $total_amount
 * @property BookingQuoteStatus $status
 * @property Carbon $expires_at
 * @property Carbon|null $consumed_at
 * @property string|null $idempotency_key
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class BookingQuote extends Model
{
    use HasUuids;

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'customer_id',
        'address_id',
        'zone_id',
        'booking_type',
        'currency',
        'items_snapshot',
        'pricing_snapshot',
        'duration_minutes',
        'subtotal',
        'addons_total',
        'discount_total',
        'tax_total',
        'total_amount',
        'status',
        'expires_at',
        'consumed_at',
        'idempotency_key',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'booking_type' => BookingType::class,
            'items_snapshot' => 'array',
            'pricing_snapshot' => 'array',
            'duration_minutes' => 'integer',
            'subtotal' => 'decimal:2',
            'addons_total' => 'decimal:2',
            'discount_total' => 'decimal:2',
            'tax_total' => 'decimal:2',
            'total_amount' => 'decimal:2',
            'status' => BookingQuoteStatus::class,
            'expires_at' => 'datetime',
            'consumed_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function customer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'customer_id');
    }

    /**
     * @return BelongsTo<UserAddress, $this>
     */
    public function address(): BelongsTo
    {
        return $this->belongsTo(UserAddress::class, 'address_id');
    }

    /**
     * @return BelongsTo<ServiceZone, $this>
     */
    public function zone(): BelongsTo
    {
        return $this->belongsTo(ServiceZone::class, 'zone_id');
    }

    public function isExpired(): bool
    {
        return $this->expires_at->isPast();
    }
}
