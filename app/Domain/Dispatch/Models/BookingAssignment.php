<?php

namespace App\Domain\Dispatch\Models;

use App\Domain\Booking\Models\Booking;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\AssignmentType;
use App\Enums\BookingAssignmentStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $booking_id
 * @property int $worker_id
 * @property BookingAssignmentStatus $status
 * @property int $offer_round
 * @property string $offer_token
 * @property Carbon $offered_at
 * @property Carbon $expires_at
 * @property Carbon|null $responded_at
 * @property Carbon|null $assigned_at
 * @property string|null $rejection_reason
 * @property int|null $eta_minutes
 * @property Carbon|null $eta_updated_at
 * @property int|null $distance_meters
 * @property string|null $ranking_score
 * @property AssignmentType $assignment_type
 * @property int|null $assigned_by
 * @property string|null $override_reason
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class BookingAssignment extends Model
{
    protected $fillable = [
        'booking_id',
        'worker_id',
        'status',
        'offer_round',
        'offer_token',
        'offered_at',
        'expires_at',
        'responded_at',
        'assigned_at',
        'rejection_reason',
        'eta_minutes',
        'eta_updated_at',
        'distance_meters',
        'ranking_score',
        'assignment_type',
        'assigned_by',
        'override_reason',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'status' => BookingAssignmentStatus::class,
            'offer_round' => 'integer',
            'offered_at' => 'datetime',
            'expires_at' => 'datetime',
            'responded_at' => 'datetime',
            'assigned_at' => 'datetime',
            'eta_minutes' => 'integer',
            'eta_updated_at' => 'datetime',
            'distance_meters' => 'integer',
            'ranking_score' => 'decimal:4',
            'assignment_type' => AssignmentType::class,
        ];
    }

    /**
     * @return BelongsTo<Booking, $this>
     */
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class, 'booking_id');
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
    public function assigner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_by');
    }

    public function isOfferExpired(): bool
    {
        return $this->expires_at->isPast();
    }
}
