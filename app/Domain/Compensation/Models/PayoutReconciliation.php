<?php

namespace App\Domain\Compensation\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $payout_id
 * @property string $provider
 * @property string|null $external_reference
 * @property string $status
 * @property int $settled_minor
 * @property array<string, mixed>|null $raw_payload
 * @property Carbon|null $reconciled_at
 * @property int|null $reconciled_by
 * @property string|null $notes
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class PayoutReconciliation extends Model
{
    protected $fillable = [
        'payout_id',
        'provider',
        'external_reference',
        'status',
        'settled_minor',
        'raw_payload',
        'reconciled_at',
        'reconciled_by',
        'notes',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'settled_minor' => 'integer',
            'raw_payload' => 'array',
            'reconciled_at' => 'datetime',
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
     * @return BelongsTo<User, $this>
     */
    public function reconciler(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reconciled_by');
    }
}
