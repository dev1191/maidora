<?php

namespace Database\Factories;

use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerDocumentStatus;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<WorkerDocument>
 */
class WorkerDocumentFactory extends Factory
{
    protected $model = WorkerDocument::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'worker_id' => WorkerProfile::factory(),
            'document_type_id' => WorkerDocumentType::factory(),
            'storage_path' => 'worker-documents/1/sample.pdf',
            'original_filename' => 'sample.pdf',
            'mime_type' => 'application/pdf',
            'document_number' => strtoupper(fake()->bothify('ID-######')),
            'issued_at' => now()->subYear(),
            'expires_at' => now()->addYears(2),
            'status' => WorkerDocumentStatus::Pending,
            'reviewed_by' => null,
            'reviewed_at' => null,
            'rejection_reason' => null,
        ];
    }
}
