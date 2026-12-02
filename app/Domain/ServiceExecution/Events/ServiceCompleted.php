<?php

namespace App\Domain\ServiceExecution\Events;

use App\Domain\Booking\Models\Booking;
use App\Domain\ServiceExecution\Models\ServiceExecution;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ServiceCompleted implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public readonly Booking $booking,
        public readonly ServiceExecution $execution,
    ) {}

    /**
     * @return array<int, Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("customer.{$this->booking->customer_id}"),
            new PrivateChannel("worker.{$this->execution->worker_id}"),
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
            'worker_id' => $this->execution->worker_id,
            'status' => $this->booking->status->value,
            'finish_at' => $this->execution->finish_at?->toIso8601String(),
        ];
    }
}
