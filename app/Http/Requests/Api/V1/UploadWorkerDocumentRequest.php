<?php

namespace App\Http\Requests\Api\V1;

use App\Domain\Worker\Models\WorkerDocumentType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UploadWorkerDocumentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $expiresAtRules = ['nullable', 'date', 'after:today'];

        $documentTypeId = $this->integer('document_type_id');
        if ($documentTypeId > 0) {
            $requiresExpiry = WorkerDocumentType::query()
                ->whereKey($documentTypeId)
                ->where('is_active', true)
                ->where('requires_expiry', true)
                ->exists();

            if ($requiresExpiry) {
                $expiresAtRules = ['required', 'date', 'after:today'];
            }
        }

        return [
            'document_type_id' => [
                'required',
                'integer',
                Rule::exists('worker_document_types', 'id')->where('is_active', true),
            ],
            'file' => ['required', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:5120'],
            'document_number' => ['nullable', 'string', 'max:120'],
            'issued_at' => ['nullable', 'date'],
            'expires_at' => $expiresAtRules,
        ];
    }
}
