<?php

namespace App\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class BookingStatusUpdated implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public readonly int $bookingId,
        public readonly ?int $customerId,
        public readonly string $status,
        public readonly ?string $reasonCode = null,
    ) {}

    /**
     * @return array<int, PrivateChannel>
     */
    public function broadcastOn(): array
    {
        $channels = [
            new PrivateChannel("booking.{$this->bookingId}"),
        ];

        if ($this->customerId !== null) {
            $channels[] = new PrivateChannel("customer.{$this->customerId}");
        }

        return $channels;
    }

    public function broadcastAs(): string
    {
        return 'booking.status_updated';
    }

    /**
     * @return array<string, mixed>
     */
    public function broadcastWith(): array
    {
        return [
            'booking_id' => $this->bookingId,
            'status' => $this->status,
            'reason_code' => $this->reasonCode,
            'updated_at' => now()->toIso8601String(),
        ];
    }
}
