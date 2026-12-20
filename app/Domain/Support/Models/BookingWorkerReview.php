<?php

namespace App\Domain\Support\Models;

use App\Domain\Booking\Models\Booking;
use App\Domain\Worker\Models\WorkerProfile;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $booking_id
 * @property int $worker_profile_id
 * @property int $customer_id
 * @property int $rating
 * @property string|null $comment
 * @property array<int, string>|null $tags
 * @property Carbon|null $created_at
 */
class BookingWorkerReview extends Model
{
    protected $fillable = [
        'booking_id',
        'worker_profile_id',
        'customer_id',
        'rating',
        'comment',
        'tags',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'rating' => 'integer',
            'tags' => 'array',
        ];
    }

    /** @return BelongsTo<Booking, $this> */
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    /** @return BelongsTo<WorkerProfile, $this> */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_profile_id');
    }

    /** @return BelongsTo<User, $this> */
    public function customer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'customer_id');
    }
}
