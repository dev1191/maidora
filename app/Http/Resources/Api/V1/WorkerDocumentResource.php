<?php

namespace App\Http\Resources\Api\V1;

use App\Domain\Worker\Models\WorkerDocument;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin WorkerDocument
 */
class WorkerDocumentResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'document_type_id' => $this->document_type_id,
            'document_type' => $this->whenLoaded('documentType', fn (): ?array => $this->documentType ? [
                'id' => $this->documentType->id,
                'name' => $this->documentType->name,
                'slug' => $this->documentType->slug,
                'is_required' => $this->documentType->is_required,
                'requires_expiry' => $this->documentType->requires_expiry,
            ] : null),
            'original_filename' => $this->original_filename,
            'issued_at' => $this->issued_at?->toDateString(),
            'expires_at' => $this->expires_at?->toDateString(),
            'status' => $this->status->value,
            'rejection_reason' => $this->rejection_reason,
            'reviewed_at' => $this->reviewed_at?->toIso8601String(),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
