<?php

namespace App\Domain\Worker\Models;

use App\Domain\Catalog\Models\Service;
use App\Enums\WorkerServiceEligibilityStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $worker_id
 * @property int $service_id
 * @property WorkerServiceEligibilityStatus $eligibility_status
 * @property Carbon|null $approved_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerService extends Model
{
    protected $fillable = [
        'worker_id',
        'service_id',
        'eligibility_status',
        'approved_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'eligibility_status' => WorkerServiceEligibilityStatus::class,
            'approved_at' => 'datetime',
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
     * @return BelongsTo<Service, $this>
     */
    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class, 'service_id');
    }
}
