<?php

namespace App\Domain\Booking\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $booking_id
 * @property Carbon|null $old_start_at
 * @property Carbon|null $old_end_at
 * @property Carbon $new_start_at
 * @property Carbon $new_end_at
 * @property string $changed_by_type
 * @property int|null $changed_by_id
 * @property string|null $reason
 * @property string $fee_amount
 * @property string $currency
 * @property Carbon $created_at
 */
class BookingRescheduleHistory extends Model
{
    public $timestamps = false;

    protected $table = 'booking_reschedule_history';

    protected $fillable = [
        'booking_id',
        'old_start_at',
        'old_end_at',
        'new_start_at',
        'new_end_at',
        'changed_by_type',
        'changed_by_id',
        'reason',
        'fee_amount',
        'currency',
        'created_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'old_start_at' => 'datetime',
            'old_end_at' => 'datetime',
            'new_start_at' => 'datetime',
            'new_end_at' => 'datetime',
            'fee_amount' => 'decimal:2',
            'created_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<Booking, $this>
     */
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class, 'booking_id');
    }
}
