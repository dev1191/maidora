<?php

namespace App\Domain\Compensation\Models;

use App\Enums\CompensationModel;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;
use Spatie\Translatable\HasTranslations;

/**
 * @property int $id
 * @property string $code
 * @property string $name
 * @property string|null $description
 * @property CompensationModel $pay_model
 * @property string $currency
 * @property int $hourly_rate_minor
 * @property int $per_booking_flat_minor
 * @property int $per_booking_percent_bps
 * @property int $per_shift_flat_minor
 * @property int $overtime_multiplier_bps
 * @property array<string, mixed>|null $rules
 * @property bool $active
 * @property int $tier_rank
 * @property int|null $min_bookings_30d
 * @property float|null $min_rating
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerCompensationPlan extends Model
{
    use HasTranslations, LogsActivity;

    /** @var array<int, string> */
    public array $translatable = ['name', 'description'];

    protected $fillable = [
        'code',
        'name',
        'description',
        'pay_model',
        'currency',
        'hourly_rate_minor',
        'per_booking_flat_minor',
        'per_booking_percent_bps',
        'per_shift_flat_minor',
        'overtime_multiplier_bps',
        'rules',
        'active',
        'tier_rank',
        'min_bookings_30d',
        'min_rating',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'pay_model' => CompensationModel::class,
            'hourly_rate_minor' => 'integer',
            'per_booking_flat_minor' => 'integer',
            'per_booking_percent_bps' => 'integer',
            'per_shift_flat_minor' => 'integer',
            'overtime_multiplier_bps' => 'integer',
            'rules' => 'array',
            'active' => 'boolean',
            'tier_rank' => 'integer',
            'min_bookings_30d' => 'integer',
            'min_rating' => 'float',
        ];
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['name', 'pay_model', 'hourly_rate_minor', 'per_booking_flat_minor', 'per_booking_percent_bps', 'per_shift_flat_minor', 'active'])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
    }

    /**
     * @return HasMany<WorkerCompensationPlanAssignment, $this>
     */
    public function assignments(): HasMany
    {
        return $this->hasMany(WorkerCompensationPlanAssignment::class, 'compensation_plan_id');
    }
}
