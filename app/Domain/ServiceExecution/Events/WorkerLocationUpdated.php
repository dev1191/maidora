<?php

namespace App\Domain\ServiceExecution\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class WorkerLocationUpdated implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public readonly int $bookingId,
        public readonly int $workerId,
        public readonly float $latitude,
        public readonly float $longitude,
        public readonly ?int $accuracyMeters = null,
    ) {}

    /**
     * @return array<int, Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("booking.{$this->bookingId}"),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function broadcastWith(): array
    {
        return [
            'booking_id' => $this->bookingId,
            'worker_id' => $this->workerId,
            'latitude' => $this->latitude,
            'longitude' => $this->longitude,
            'accuracy_m' => $this->accuracyMeters,
            'updated_at' => now()->toIso8601String(),
        ];
    }
}
