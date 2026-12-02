<?php

namespace App\Domain\Catalog\Models;

use App\Enums\CouponDiscountType;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

/**
 * @property int $id
 * @property string $code
 * @property string $name
 * @property string|null $description
 * @property CouponDiscountType $discount_type
 * @property string $discount_value
 * @property string|null $max_discount_amount
 * @property string|null $min_booking_amount
 * @property int|null $usage_limit_total
 * @property int|null $usage_limit_per_user
 * @property int $used_count
 * @property bool $first_booking_only
 * @property Carbon|null $starts_at
 * @property Carbon|null $expires_at
 * @property bool $is_active
 * @property int|null $created_by
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property Carbon|null $deleted_at
 */
class Coupon extends Model
{
    use LogsActivity, SoftDeletes;

    protected $fillable = [
        'code',
        'name',
        'description',
        'discount_type',
        'discount_value',
        'max_discount_amount',
        'min_booking_amount',
        'usage_limit_total',
        'usage_limit_per_user',
        'used_count',
        'first_booking_only',
        'starts_at',
        'expires_at',
        'is_active',
        'created_by',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'discount_type' => CouponDiscountType::class,
            'discount_value' => 'decimal:2',
            'max_discount_amount' => 'decimal:2',
            'min_booking_amount' => 'decimal:2',
            'usage_limit_total' => 'integer',
            'usage_limit_per_user' => 'integer',
            'used_count' => 'integer',
            'first_booking_only' => 'boolean',
            'starts_at' => 'datetime',
            'expires_at' => 'datetime',
            'is_active' => 'boolean',
        ];
    }

    /**
     * @return Attribute<string, string>
     */
    protected function code(): Attribute
    {
        return Attribute::make(
            set: static fn (string $value): string => strtoupper(trim($value)),
        );
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['code', 'name', 'discount_type', 'discount_value', 'is_active', 'starts_at', 'expires_at'])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * @return BelongsToMany<ServiceCategory, $this>
     */
    public function categories(): BelongsToMany
    {
        return $this->belongsToMany(ServiceCategory::class, 'coupon_categories', 'coupon_id', 'service_category_id')
            ->withTimestamps();
    }

    /**
     * @return BelongsToMany<Service, $this>
     */
    public function services(): BelongsToMany
    {
        return $this->belongsToMany(Service::class, 'coupon_services', 'coupon_id', 'service_id')
            ->withTimestamps();
    }

    /**
     * @return HasMany<CouponUsage, $this>
     */
    public function usages(): HasMany
    {
        return $this->hasMany(CouponUsage::class);
    }

    /**
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeActive(Builder $query): Builder
    {
        $now = now();

        return $query
            ->where('is_active', true)
            ->where(function (Builder $sub) use ($now): void {
                $sub->whereNull('starts_at')->orWhere('starts_at', '<=', $now);
            })
            ->where(function (Builder $sub) use ($now): void {
                $sub->whereNull('expires_at')->orWhere('expires_at', '>=', $now);
            });
    }

    public function isCurrentlyValid(): bool
    {
        if (! $this->is_active) {
            return false;
        }

        $now = now();

        if ($this->starts_at !== null && $this->starts_at->gt($now)) {
            return false;
        }

        if ($this->expires_at !== null && $this->expires_at->lt($now)) {
            return false;
        }

        if ($this->usage_limit_total !== null && $this->used_count >= $this->usage_limit_total) {
            return false;
        }

        return true;
    }

    public function isApplicableTo(?int $serviceId, ?int $categoryId): bool
    {
        $hasServiceRestrictions = $this->services()->exists();
        $hasCategoryRestrictions = $this->categories()->exists();

        if (! $hasServiceRestrictions && ! $hasCategoryRestrictions) {
            return true;
        }

        if ($serviceId !== null && $hasServiceRestrictions && $this->services()->whereKey($serviceId)->exists()) {
            return true;
        }

        if ($categoryId !== null && $hasCategoryRestrictions && $this->categories()->whereKey($categoryId)->exists()) {
            return true;
        }

        return false;
    }

    public function calculateDiscount(float $subtotal): float
    {
        if ($subtotal <= 0) {
            return 0.0;
        }

        if ($this->min_booking_amount !== null && $subtotal < (float) $this->min_booking_amount) {
            return 0.0;
        }

        $raw = $this->discount_type === CouponDiscountType::Percentage
            ? round($subtotal * ((float) $this->discount_value / 100), 2)
            : (float) $this->discount_value;

        if ($this->max_discount_amount !== null) {
            $raw = min($raw, (float) $this->max_discount_amount);
        }

        return max(0.0, min($subtotal, round($raw, 2)));
    }
}
