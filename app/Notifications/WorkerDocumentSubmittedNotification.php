<?php

namespace App\Notifications;

use App\Domain\Worker\Models\WorkerDocument;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

/**
 * @property-read WorkerDocument $document
 */
class WorkerDocumentSubmittedNotification extends Notification
{
    use Queueable;

    public function __construct(public readonly WorkerDocument $document) {}

    /**
     * @return list<string>
     */
    public function via(object $notifiable): array
    {
        return ['database', 'broadcast'];
    }

    /**
     * @return array<string, mixed>
     */
    public function toDatabase(object $notifiable): array
    {
        return $this->payload();
    }

    /**
     * @return array<string, mixed>
     */
    public function toBroadcast(object $notifiable): array
    {
        return $this->payload();
    }

    /**
     * @return array<string, mixed>
     */
    private function payload(): array
    {
        $worker = $this->document->worker;
        $documentType = $this->document->documentType;
        $workerName = $worker->display_name ?? 'Unknown Worker';

        return [
            'type' => 'worker_document_submitted',
            'document_id' => $this->document->id,
            'worker_id' => $worker?->id,
            'worker_name' => $worker?->display_name,
            'worker_code' => $worker?->worker_code,
            'document_type_name' => $documentType?->name,
            'status' => $this->document->status->value,
            'message' => "New document submitted by {$workerName}",
            'url' => route('admin.worker-documents.index', false),
            'created_at' => $this->document->created_at?->toIso8601String(),
        ];
    }
}
