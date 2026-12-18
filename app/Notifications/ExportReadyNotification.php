<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class ExportReadyNotification extends Notification
{
    use Queueable;

    public function __construct(
        public readonly string $filename,
        public readonly string $downloadUrl,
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
            'type' => 'export_ready',
            'filename' => $this->filename,
            'url' => $this->downloadUrl,
            'download_url' => $this->downloadUrl,
            'message' => "Your export {$this->filename} is ready to download.",
        ];
    }
}
