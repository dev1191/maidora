<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Worker\Actions\UploadWorkerDocumentAction;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Http\Requests\Api\V1\UploadWorkerDocumentRequest;
use App\Http\Resources\Api\V1\WorkerDocumentResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\UploadedFile;
use Illuminate\Validation\ValidationException;

class WorkerDocumentController extends ApiController
{
    public function store(UploadWorkerDocumentRequest $request, UploadWorkerDocumentAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile()->first();

        if ($worker === null) {
            throw ValidationException::withMessages([
                'worker' => ['Create your worker onboarding profile before uploading documents.'],
            ]);
        }

        /** @var WorkerDocumentType $documentType */
        $documentType = WorkerDocumentType::query()->findOrFail((int) $request->validated('document_type_id'));

        /** @var UploadedFile $file */
        $file = $request->file('file');

        $document = $action->execute(
            worker: $worker,
            documentType: $documentType,
            file: $file,
            documentNumber: $request->validated('document_number'),
            issuedAt: $request->validated('issued_at'),
            expiresAt: $request->validated('expires_at'),
        );

        $document->load('documentType');

        return $this->success(WorkerDocumentResource::make($document), status: 201);
    }
}
