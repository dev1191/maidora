<?php

namespace App\Domain\Booking\Models;

use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServicePackage;
use App\Enums\BookingItemType;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $booking_id
 * @property int $service_id
 * @property int|null $package_id
 * @property int|null $addon_id
 * @property BookingItemType $item_type
 * @property string $name_snapshot
 * @property int $duration_minutes
 * @property int $quantity
 * @property string $unit_price
 * @property string $total_price
 * @property array<string, mixed>|null $metadata_snapshot
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class BookingItem extends Model
{
    protected $fillable = [
        'booking_id',
        'service_id',
        'package_id',
        'addon_id',
        'item_type',
        'name_snapshot',
        'duration_minutes',
        'quantity',
        'unit_price',
        'total_price',
        'metadata_snapshot',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'item_type' => BookingItemType::class,
            'duration_minutes' => 'integer',
            'quantity' => 'integer',
            'unit_price' => 'decimal:2',
            'total_price' => 'decimal:2',
            'metadata_snapshot' => 'array',
        ];
    }

    /**
     * @return BelongsTo<Booking, $this>
     */
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class, 'booking_id');
    }

    /**
     * @return BelongsTo<Service, $this>
     */
    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class, 'service_id');
    }

    /**
     * @return BelongsTo<ServicePackage, $this>
     */
    public function package(): BelongsTo
    {
        return $this->belongsTo(ServicePackage::class, 'package_id');
    }

    /**
     * @return BelongsTo<Addon, $this>
     */
    public function addon(): BelongsTo
    {
        return $this->belongsTo(Addon::class, 'addon_id');
    }
}
