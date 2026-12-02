<?php

namespace App\Domain\Dispatch\Events;

use App\Domain\Dispatch\Models\BookingAssignment;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class WorkerOfferCreated implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public readonly BookingAssignment $assignment,
    ) {}

    /**
     * @return array<int, Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("worker.{$this->assignment->worker_id}"),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function broadcastWith(): array
    {
        return [
            'offer_id' => $this->assignment->id,
            'booking_id' => $this->assignment->booking_id,
            'offer_round' => $this->assignment->offer_round,
            'expires_at' => $this->assignment->expires_at->toIso8601String(),
        ];
    }
}
