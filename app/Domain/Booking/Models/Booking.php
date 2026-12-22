<?php

namespace App\Domain\Booking\Models;

use App\Domain\Customer\Models\UserAddress;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\ServiceExecution\Models\ServiceExecution;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\PaymentStatus;
use App\Models\User;
use Database\Factories\BookingFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $booking_number
 * @property int $customer_id
 * @property int $address_id
 * @property int $zone_id
 * @property string|null $quote_id
 * @property BookingType $booking_type
 * @property Carbon|null $scheduled_start_at
 * @property Carbon|null $scheduled_end_at
 * @property Carbon|null $service_start_at
 * @property Carbon|null $service_end_at
 * @property int $duration_minutes
 * @property BookingStatus $status
 * @property string $currency
 * @property string $subtotal
 * @property string $addon_total
 * @property string $discount_total
 * @property string $tax_total
 * @property string $total_amount
 * @property array<string, mixed> $pricing_snapshot
 * @property array<string, mixed> $address_snapshot
 * @property string|null $cancellation_reason_code
 * @property string $cancellation_fee_amount
 * @property int|null $cancelled_by
 * @property Carbon|null $cancelled_at
 * @property int|null $preferred_worker_id
 * @property Carbon|null $no_show_reported_at
 * @property int|null $no_show_reported_by
 * @property Carbon|null $customer_coming_acknowledged_at
 * @property PaymentStatus $payment_status
 * @property string|null $idempotency_key
 * @property string|null $start_code_hash
 * @property string|null $start_code_encrypted
 * @property Carbon|null $start_code_expires_at
 * @property int $start_code_attempts
 * @property Carbon|null $start_code_locked_until
 * @property string|null $completion_code_hash
 * @property string|null $completion_code_encrypted
 * @property Carbon|null $completion_code_expires_at
 * @property int $completion_code_attempts
 * @property Carbon|null $completion_code_locked_until
 * @property int $version
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class Booking extends Model
{
    /** @use HasFactory<BookingFactory> */
    use HasFactory;

    protected $fillable = [
        'booking_number',
        'customer_id',
        'address_id',
        'zone_id',
        'preferred_worker_id',
        'quote_id',
        'booking_type',
        'scheduled_start_at',
        'scheduled_end_at',
        'service_start_at',
        'service_end_at',
        'duration_minutes',
        'status',
        'currency',
        'subtotal',
        'addon_total',
        'discount_total',
        'tax_total',
        'total_amount',
        'pricing_snapshot',
        'address_snapshot',
        'cancellation_reason_code',
        'cancellation_fee_amount',
        'cancelled_by',
        'cancelled_at',
        'no_show_reported_at',
        'no_show_reported_by',
        'customer_coming_acknowledged_at',
        'payment_status',
        'idempotency_key',
        'start_code_hash',
        'start_code_encrypted',
        'start_code_expires_at',
        'start_code_attempts',
        'start_code_locked_until',
        'completion_code_hash',
        'completion_code_encrypted',
        'completion_code_expires_at',
        'completion_code_attempts',
        'completion_code_locked_until',
        'version',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'booking_type' => BookingType::class,
            'scheduled_start_at' => 'datetime',
            'scheduled_end_at' => 'datetime',
            'service_start_at' => 'datetime',
            'service_end_at' => 'datetime',
            'duration_minutes' => 'integer',
            'status' => BookingStatus::class,
            'subtotal' => 'decimal:2',
            'addon_total' => 'decimal:2',
            'discount_total' => 'decimal:2',
            'tax_total' => 'decimal:2',
            'total_amount' => 'decimal:2',
            'pricing_snapshot' => 'array',
            'address_snapshot' => 'array',
            'cancellation_fee_amount' => 'decimal:2',
            'cancelled_at' => 'datetime',
            'no_show_reported_at' => 'datetime',
            'customer_coming_acknowledged_at' => 'datetime',
            'payment_status' => PaymentStatus::class,
            'start_code_expires_at' => 'datetime',
            'start_code_attempts' => 'integer',
            'start_code_locked_until' => 'datetime',
            'completion_code_expires_at' => 'datetime',
            'completion_code_attempts' => 'integer',
            'completion_code_locked_until' => 'datetime',
            'version' => 'integer',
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

    /**
     * @return BelongsTo<BookingQuote, $this>
     */
    public function quote(): BelongsTo
    {
        return $this->belongsTo(BookingQuote::class, 'quote_id');
    }

    /**
     * @return HasMany<BookingItem, $this>
     */
    public function items(): HasMany
    {
        return $this->hasMany(BookingItem::class, 'booking_id');
    }

    /**
     * @return HasMany<BookingStatusHistory, $this>
     */
    public function statusHistory(): HasMany
    {
        return $this->hasMany(BookingStatusHistory::class, 'booking_id')->orderBy('id');
    }

    /**
     * @return HasMany<BookingRescheduleHistory, $this>
     */
    public function rescheduleHistory(): HasMany
    {
        return $this->hasMany(BookingRescheduleHistory::class, 'booking_id')->orderBy('id');
    }

    /**
     * @return HasMany<BookingAssignment, $this>
     */
    public function assignments(): HasMany
    {
        return $this->hasMany(BookingAssignment::class, 'booking_id')->orderByDesc('id');
    }

    /**
     * @return HasOne<BookingAssignment, $this>
     */
    public function activeAssignment(): HasOne
    {
        return $this->hasOne(BookingAssignment::class, 'booking_id')
            ->whereIn('status', [
                BookingAssignmentStatus::Assigned->value,
                BookingAssignmentStatus::Accepted->value,
                BookingAssignmentStatus::Completed->value,
            ])
            ->latestOfMany();
    }

    public function isChatWritable(): bool
    {
        return in_array($this->status, [
            BookingStatus::Assigned,
            BookingStatus::Accepted,
            BookingStatus::Arriving,
            BookingStatus::Arrived,
            BookingStatus::InProgress,
        ], true) && $this->activeAssignment !== null;
    }

    /**
     * @return HasOne<ServiceExecution, $this>
     */
    public function execution(): HasOne
    {
        return $this->hasOne(ServiceExecution::class, 'booking_id');
    }

    protected static function newFactory(): BookingFactory
    {
        return BookingFactory::new();
    }
}
