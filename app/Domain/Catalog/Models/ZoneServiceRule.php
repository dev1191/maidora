<?php

namespace App\Domain\Catalog\Models;

use App\Domain\Zone\Models\ServiceZone;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $zone_id
 * @property int $service_id
 * @property bool $active
 * @property int $min_notice_minutes
 * @property bool $instant_enabled
 * @property bool $scheduled_enabled
 * @property int|null $capacity_limit
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class ZoneServiceRule extends Model
{
    protected $fillable = [
        'zone_id',
        'service_id',
        'active',
        'min_notice_minutes',
        'instant_enabled',
        'scheduled_enabled',
        'capacity_limit',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'active' => 'boolean',
            'min_notice_minutes' => 'integer',
            'instant_enabled' => 'boolean',
            'scheduled_enabled' => 'boolean',
            'capacity_limit' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<ServiceZone, $this>
     */
    public function zone(): BelongsTo
    {
        return $this->belongsTo(ServiceZone::class, 'zone_id');
    }

    /**
     * @return BelongsTo<Service, $this>
     */
    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class, 'service_id');
    }
}
