<?php

namespace App\Domain\Support\Models;

use App\Domain\Booking\Models\Booking;
use App\Enums\SupportTicketPriority;
use App\Enums\SupportTicketStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $ticket_number
 * @property int $user_id
 * @property int|null $booking_id
 * @property int|null $booking_issue_id
 * @property string $subject
 * @property string $category
 * @property SupportTicketPriority $priority
 * @property SupportTicketStatus $status
 * @property int|null $assigned_to
 * @property Carbon|null $last_reply_at
 * @property Carbon|null $closed_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class SupportTicket extends Model
{
    protected $fillable = [
        'ticket_number',
        'user_id',
        'booking_id',
        'booking_issue_id',
        'subject',
        'category',
        'priority',
        'status',
        'assigned_to',
        'last_reply_at',
        'closed_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'priority' => SupportTicketPriority::class,
            'status' => SupportTicketStatus::class,
            'last_reply_at' => 'datetime',
            'closed_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return BelongsTo<Booking, $this>
     */
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    /**
     * @return BelongsTo<BookingIssue, $this>
     */
    public function issue(): BelongsTo
    {
        return $this->belongsTo(BookingIssue::class, 'booking_issue_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function assignee(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    /**
     * @return HasMany<SupportTicketMessage, $this>
     */
    public function messages(): HasMany
    {
        return $this->hasMany(SupportTicketMessage::class);
    }

    /**
     * Public messages visible to customer/worker APIs (never includes internal staff notes).
     *
     * @return HasMany<SupportTicketMessage, $this>
     */
    public function publicMessages(): HasMany
    {
        return $this->hasMany(SupportTicketMessage::class)
            ->where('is_internal_note', false);
    }
}
