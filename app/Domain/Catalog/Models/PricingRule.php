<?php

namespace App\Domain\Catalog\Models;

use App\Domain\Zone\Models\ServiceZone;
use Database\Factories\PricingRuleFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

/**
 * @property int $id
 * @property string $name
 * @property string $code
 * @property int|null $zone_id
 * @property int|null $service_id
 * @property string $modifier_type
 * @property string $modifier_value
 * @property string|null $tax_rate_percent
 * @property string|null $platform_fee_amount
 * @property string $policy_version
 * @property Carbon $effective_from
 * @property Carbon|null $effective_until
 * @property bool $active
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class PricingRule extends Model
{
    /** @use HasFactory<PricingRuleFactory> */
    use HasFactory, LogsActivity;

    protected $fillable = [
        'name',
        'code',
        'zone_id',
        'service_id',
        'modifier_type',
        'modifier_value',
        'tax_rate_percent',
        'platform_fee_amount',
        'policy_version',
        'effective_from',
        'effective_until',
        'active',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'modifier_value' => 'decimal:2',
            'tax_rate_percent' => 'decimal:2',
            'platform_fee_amount' => 'decimal:2',
            'effective_from' => 'datetime',
            'effective_until' => 'datetime',
            'active' => 'boolean',
        ];
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['name', 'modifier_type', 'modifier_value', 'tax_rate_percent', 'platform_fee_amount', 'policy_version', 'active'])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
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

    protected static function newFactory(): PricingRuleFactory
    {
        return PricingRuleFactory::new();
    }
}
