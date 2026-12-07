<?php

namespace App\Domain\Booking\Models;

use App\Domain\Worker\Models\WorkerProfile;
use App\Models\User;
use Database\Factories\BookingConversationFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property int $booking_id
 * @property int $customer_id
 * @property int $worker_id
 * @property Booking|null $booking
 */
class BookingConversation extends Model
{
    /** @use HasFactory<BookingConversationFactory> */
    use HasFactory;

    protected $fillable = [
        'booking_id',
        'customer_id',
        'worker_id',
    ];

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
    public function customer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'customer_id');
    }

    /**
     * @return BelongsTo<WorkerProfile, $this>
     */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_id');
    }

    /**
     * @return HasMany<BookingChatMessage, $this>
     */
    public function messages(): HasMany
    {
        return $this->hasMany(BookingChatMessage::class, 'booking_conversation_id');
    }

    public function isParticipant(User $user): bool
    {
        return $user->id === $this->customer_id
            || $user->workerProfile?->id === $this->worker_id;
    }

    public function canSendMessages(): bool
    {
        $booking = $this->booking;

        if ($booking === null || $booking->customer_id !== $this->customer_id || ! $booking->isChatWritable()) {
            return false;
        }

        return $booking->activeAssignment?->worker_id === $this->worker_id;
    }

    protected static function newFactory(): BookingConversationFactory
    {
        return BookingConversationFactory::new();
    }
}
