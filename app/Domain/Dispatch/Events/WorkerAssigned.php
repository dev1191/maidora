<?php

namespace App\Domain\Dispatch\Events;

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Models\BookingAssignment;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class WorkerAssigned implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public readonly Booking $booking,
        public readonly BookingAssignment $assignment,
    ) {}

    /**
     * @return array<int, Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("customer.{$this->booking->customer_id}"),
            new PrivateChannel("worker.{$this->assignment->worker_id}"),
            new PrivateChannel("booking.{$this->booking->id}"),
            new PrivateChannel("operations.{$this->booking->zone_id}"),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function broadcastWith(): array
    {
        return [
            'booking_id' => $this->booking->id,
            'booking_number' => $this->booking->booking_number,
            'worker_id' => $this->assignment->worker_id,
            'status' => $this->booking->status->value,
        ];
    }
}
