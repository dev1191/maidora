<?php

namespace App\Events;

use App\Domain\Booking\Models\BookingChatMessage;
use App\Http\Resources\Api\V1\BookingChatMessageResource;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class BookingChatMessageSent implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(public BookingChatMessage $message) {}

    public function broadcastOn(): array
    {
        return [
            new PrivateChannel('conversation.'.$this->message->booking_conversation_id),
        ];
    }

    public function broadcastAs(): string
    {
        return 'booking.chat.message.sent';
    }

    /**
     * @return array<string, array<string, mixed>>
     */
    public function broadcastWith(): array
    {
        return [
            'message' => (new BookingChatMessageResource($this->message))->resolve(request()),
        ];
    }
}
