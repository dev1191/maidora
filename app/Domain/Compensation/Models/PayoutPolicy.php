<?php

namespace App\Domain\Compensation\Models;

use App\Domain\Zone\Models\ServiceZone;
use App\Enums\PayoutMode;
use App\Enums\PayoutSchedule;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int|null $zone_id
 * @property string $name
 * @property PayoutMode $payout_mode
 * @property PayoutSchedule $payout_schedule
 * @property int $minimum_payout_minor
 * @property int $hold_days
 * @property bool $require_verified_account
 * @property string $currency
 * @property bool $active
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class PayoutPolicy extends Model
{
    protected $fillable = [
        'zone_id',
        'name',
        'payout_mode',
        'payout_schedule',
        'minimum_payout_minor',
        'hold_days',
        'require_verified_account',
        'currency',
        'active',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'payout_mode' => PayoutMode::class,
            'payout_schedule' => PayoutSchedule::class,
            'minimum_payout_minor' => 'integer',
            'hold_days' => 'integer',
            'require_verified_account' => 'boolean',
            'active' => 'boolean',
        ];
    }

    /**
     * @return BelongsTo<ServiceZone, $this>
     */
    public function zone(): BelongsTo
    {
        return $this->belongsTo(ServiceZone::class, 'zone_id');
    }
}
