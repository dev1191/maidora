<?php

namespace App\Domain\Booking\Models;

use App\Models\User;
use Database\Factories\BookingChatMessageFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $booking_conversation_id
 * @property int $sender_id
 * @property string $sender_role
 * @property string|null $body
 * @property string $type
 * @property array<int, array{path: string, mime_type: string}>|null $attachments
 * @property Carbon|null $created_at
 */
class BookingChatMessage extends Model
{
    /** @use HasFactory<BookingChatMessageFactory> */
    use HasFactory;

    protected $fillable = [
        'booking_conversation_id',
        'sender_id',
        'sender_role',
        'body',
        'type',
        'attachments',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'attachments' => 'array',
        ];
    }

    /**
     * @return BelongsTo<BookingConversation, $this>
     */
    public function conversation(): BelongsTo
    {
        return $this->belongsTo(BookingConversation::class, 'booking_conversation_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function sender(): BelongsTo
    {
        return $this->belongsTo(User::class, 'sender_id');
    }

    protected static function newFactory(): BookingChatMessageFactory
    {
        return BookingChatMessageFactory::new();
    }
}
