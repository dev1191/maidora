<?php

namespace App\Domain\Availability\Models;

use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\ShiftBlockType;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $worker_id
 * @property Carbon $start_at
 * @property Carbon $end_at
 * @property ShiftBlockType $block_type
 * @property int|null $approved_by
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerShiftBlock extends Model
{
    protected $fillable = [
        'worker_id',
        'start_at',
        'end_at',
        'block_type',
        'approved_by',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'start_at' => 'datetime',
            'end_at' => 'datetime',
            'block_type' => ShiftBlockType::class,
        ];
    }

    /**
     * @return BelongsTo<WorkerProfile, $this>
     */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }
}
