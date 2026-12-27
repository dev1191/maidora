<?php

namespace App\Domain\Worker\Models;

use App\Domain\Availability\Models\WorkerShiftBlock;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Enums\WorkerOnboardingStage;
use App\Models\User;
use Database\Factories\WorkerProfileFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

/**
 * @property int $id
 * @property int $user_id
 * @property string $worker_code
 * @property string $display_name
 * @property WorkerApprovalStatus $approval_status
 * @property WorkerOnboardingStage|null $onboarding_stage
 * @property WorkerAvailabilityStatus $availability_status
 * @property string $rating_average
 * @property int $rating_count
 * @property int|null $home_zone_id
 * @property Carbon|null $last_online_at
 * @property string|null $current_latitude
 * @property string|null $current_longitude
 * @property int|null $location_accuracy_m
 * @property Carbon|null $location_updated_at
 * @property Carbon|null $approved_at
 * @property array<string, mixed>|null $working_hours
 * @property string|null $lunch_start
 * @property string|null $lunch_end
 * @property Carbon|null $attendance_rules_accepted_at
 * @property bool $instant_enabled
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerProfile extends Model
{
    /** @use HasFactory<WorkerProfileFactory> */
    use HasFactory, LogsActivity;

    protected $fillable = [
        'user_id',
        'worker_code',
        'display_name',
        'approval_status',
        'availability_status',
        'onboarding_stage',
        'rating_average',
        'rating_count',
        'home_zone_id',
        'experience',
        'last_online_at',
        'current_latitude',
        'current_longitude',
        'location_accuracy_m',
        'location_updated_at',
        'approved_at',
        'working_hours',
        'lunch_start',
        'lunch_end',
        'attendance_rules_accepted_at',
        'instant_enabled',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'approval_status' => WorkerApprovalStatus::class,
            'onboarding_stage' => WorkerOnboardingStage::class,
            'availability_status' => WorkerAvailabilityStatus::class,
            'rating_average' => 'decimal:2',
            'rating_count' => 'integer',
            'last_online_at' => 'datetime',
            'current_latitude' => 'decimal:7',
            'current_longitude' => 'decimal:7',
            'location_accuracy_m' => 'integer',
            'location_updated_at' => 'datetime',
            'approved_at' => 'datetime',
            'working_hours' => 'array',
            'attendance_rules_accepted_at' => 'datetime',
            'instant_enabled' => 'boolean',
        ];
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['display_name', 'approval_status', 'availability_status', 'home_zone_id'])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return BelongsTo<ServiceZone, $this>
     */
    public function homeZone(): BelongsTo
    {
        return $this->belongsTo(ServiceZone::class, 'home_zone_id');
    }

    /**
     * @return HasMany<WorkerDocument, $this>
     */
    public function documents(): HasMany
    {
        return $this->hasMany(WorkerDocument::class, 'worker_id');
    }

    /**
     * @return HasMany<WorkerService, $this>
     */
    public function workerServices(): HasMany
    {
        return $this->hasMany(WorkerService::class, 'worker_id');
    }

    /**
     * @return HasMany<BookingAssignment, $this>
     */
    public function assignments(): HasMany
    {
        return $this->hasMany(BookingAssignment::class, 'worker_id');
    }

    /**
     * @return HasMany<WorkerShiftBlock, $this>
     */
    public function shiftBlocks(): HasMany
    {
        return $this->hasMany(WorkerShiftBlock::class, 'worker_id');
    }

    public function isApproved(): bool
    {
        return $this->approval_status === WorkerApprovalStatus::Approved;
    }

    protected static function newFactory(): WorkerProfileFactory
    {
        return WorkerProfileFactory::new();
    }
}
