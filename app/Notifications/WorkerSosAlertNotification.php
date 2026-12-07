<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class WorkerSosAlertNotification extends Notification
{
    use Queueable;

    public function __construct(
        public readonly int $alertId,
        public readonly string $workerName,
        public readonly ?int $bookingId = null,
        public readonly ?string $notes = null,
    ) {}

    /**
     * @return list<string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'worker_sos_alert',
            'alert_id' => $this->alertId,
            'worker_name' => $this->workerName,
            'booking_id' => $this->bookingId,
            'notes' => $this->notes,
            'message' => "SOS alert triggered by {$this->workerName}",
        ];
    }
}
