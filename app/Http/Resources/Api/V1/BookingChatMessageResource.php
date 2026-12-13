<?php

namespace App\Http\Resources\Api\V1;

use App\Domain\Booking\Models\BookingChatMessage;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin BookingChatMessage
 */
class BookingChatMessageResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'conversation_id' => $this->booking_conversation_id,
            'sender_id' => $this->sender_id,
            'sender_role' => $this->sender_role,
            'type' => $this->type,
            'body' => $this->body,
            'attachments' => collect($this->attachments ?? [])
                ->values()
                ->map(fn (array $attachment, int $index): array => [
                    'url' => route('api.v1.chat.messages.attachments.show', [
                        'message' => $this->id,
                        'attachment' => $index,
                    ]),
                    'mime_type' => $attachment['mime_type'],
                    'size' => $attachment['size'] ?? null,
                    'name' => $attachment['name'] ?? null,
                ])
                ->all(),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
