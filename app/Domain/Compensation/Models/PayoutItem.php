<?php

namespace App\Domain\Compensation\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $payout_id
 * @property int $worker_earning_entry_id
 * @property int $amount_minor
 * @property string $currency
 * @property string|null $description
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class PayoutItem extends Model
{
    protected $fillable = [
        'payout_id',
        'worker_earning_entry_id',
        'amount_minor',
        'currency',
        'description',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'amount_minor' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<Payout, $this>
     */
    public function payout(): BelongsTo
    {
        return $this->belongsTo(Payout::class);
    }

    /**
     * @return BelongsTo<WorkerEarningEntry, $this>
     */
    public function earningEntry(): BelongsTo
    {
        return $this->belongsTo(WorkerEarningEntry::class, 'worker_earning_entry_id');
    }
}
