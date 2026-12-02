<?php

namespace App\Domain\Zone\Models;

use Database\Factories\ServiceZoneFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

/**
 * @property int $id
 * @property string $name
 * @property string $code
 * @property bool $active
 * @property array<int, array{0: float, 1: float}>|null $geometry
 * @property string $center_latitude
 * @property string $center_longitude
 * @property string $dispatch_radius_km
 * @property string $timezone
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class ServiceZone extends Model
{
    /** @use HasFactory<ServiceZoneFactory> */
    use HasFactory, LogsActivity;

    protected $fillable = [
        'name',
        'code',
        'active',
        'geometry',
        'center_latitude',
        'center_longitude',
        'dispatch_radius_km',
        'timezone',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'active' => 'boolean',
            'geometry' => 'array',
            'center_latitude' => 'decimal:7',
            'center_longitude' => 'decimal:7',
            'dispatch_radius_km' => 'decimal:2',
        ];
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['name', 'code', 'active', 'dispatch_radius_km', 'timezone'])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
    }

    /**
     * @return HasMany<ZoneOperatingHour, $this>
     */
    public function operatingHours(): HasMany
    {
        return $this->hasMany(ZoneOperatingHour::class, 'zone_id')->orderBy('weekday');
    }

    protected static function newFactory(): ServiceZoneFactory
    {
        return ServiceZoneFactory::new();
    }
}
