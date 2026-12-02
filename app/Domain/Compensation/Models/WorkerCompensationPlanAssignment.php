<?php

namespace App\Domain\Compensation\Models;

use App\Domain\Worker\Models\WorkerProfile;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $worker_profile_id
 * @property int $compensation_plan_id
 * @property Carbon $effective_from
 * @property Carbon|null $effective_to
 * @property int|null $assigned_by
 * @property string|null $notes
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerCompensationPlanAssignment extends Model
{
    protected $fillable = [
        'worker_profile_id',
        'compensation_plan_id',
        'effective_from',
        'effective_to',
        'assigned_by',
        'notes',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'effective_from' => 'date',
            'effective_to' => 'date',
        ];
    }

    /**
     * @return BelongsTo<WorkerProfile, $this>
     */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_profile_id');
    }

    /**
     * @return BelongsTo<WorkerCompensationPlan, $this>
     */
    public function plan(): BelongsTo
    {
        return $this->belongsTo(WorkerCompensationPlan::class, 'compensation_plan_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function assigner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_by');
    }
}
