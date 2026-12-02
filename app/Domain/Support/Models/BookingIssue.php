<?php

namespace App\Domain\Support\Models;

use App\Domain\Booking\Models\Booking;
use App\Domain\Compensation\Models\Payout;
use App\Domain\Payment\Models\Refund;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingIssueSeverity;
use App\Enums\BookingIssueStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

/**
 * @property int $id
 * @property string $issue_number
 * @property int $booking_id
 * @property int $reported_by_user_id
 * @property int|null $worker_profile_id
 * @property string $category
 * @property BookingIssueSeverity $severity
 * @property BookingIssueStatus $status
 * @property string $title
 * @property string $description
 * @property int|null $refund_id
 * @property int|null $payout_id
 * @property bool $hold_payout
 * @property int|null $assigned_to
 * @property int|null $resolved_by
 * @property Carbon|null $resolved_at
 * @property string|null $resolution_notes
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class BookingIssue extends Model
{
    use LogsActivity;

    protected $fillable = [
        'issue_number',
        'booking_id',
        'reported_by_user_id',
        'worker_profile_id',
        'category',
        'severity',
        'status',
        'title',
        'description',
        'refund_id',
        'payout_id',
        'hold_payout',
        'assigned_to',
        'resolved_by',
        'resolved_at',
        'resolution_notes',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'severity' => BookingIssueSeverity::class,
            'status' => BookingIssueStatus::class,
            'hold_payout' => 'boolean',
            'resolved_at' => 'datetime',
        ];
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['status', 'severity', 'refund_id', 'payout_id', 'hold_payout', 'assigned_to', 'resolved_by'])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
    }

    /**
     * @return BelongsTo<Booking, $this>
     */
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function reporter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reported_by_user_id');
    }

    /**
     * @return BelongsTo<WorkerProfile, $this>
     */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_profile_id');
    }

    /**
     * @return BelongsTo<Refund, $this>
     */
    public function refund(): BelongsTo
    {
        return $this->belongsTo(Refund::class);
    }

    /**
     * @return BelongsTo<Payout, $this>
     */
    public function payout(): BelongsTo
    {
        return $this->belongsTo(Payout::class);
    }

    /**
     * @return HasOne<SupportTicket, $this>
     */
    public function ticket(): HasOne
    {
        return $this->hasOne(SupportTicket::class, 'booking_issue_id');
    }
}
