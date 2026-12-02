<?php

namespace App\Domain\Dispatch\Events;

use App\Domain\Dispatch\Models\BookingAssignment;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class WorkerOfferExpired implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public readonly BookingAssignment $assignment,
        public readonly int $zoneId,
    ) {}

    /**
     * @return array<int, Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("worker.{$this->assignment->worker_id}"),
            new PrivateChannel("operations.{$this->zoneId}"),
        ];
    }
}
