<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Worker\Actions\ReviewWorkerDocumentAction;
use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Enums\WorkerDocumentStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Queries\WorkerDocumentListQuery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminWorkerDocumentController extends Controller
{
    public function index(Request $request, WorkerDocumentListQuery $query): Response
    {
        Gate::authorize('worker_documents.review');

        return Inertia::render('admin/workers/documents', [
            'documents' => $query->paginate($request, 15),
            'filters' => $query->filters($request, ['status']),
        ]);
    }

    public function typesIndex(): Response
    {
        Gate::authorize('worker_document_types.manage');

        $documentTypes = WorkerDocumentType::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get(['id', 'name', 'slug', 'description', 'is_required', 'requires_expiry', 'is_active', 'sort_order'])
            ->map(fn (WorkerDocumentType $type): array => [
                'id' => $type->id,
                'name' => $type->name,
                'slug' => $type->slug,
                'description' => $type->description,
                'is_required' => $type->is_required,
                'requires_expiry' => $type->requires_expiry,
                'is_active' => $type->is_active,
                'sort_order' => $type->sort_order,
            ])
            ->values()
            ->all();

        return Inertia::render('admin/workers/document-types', [
            'documentTypes' => $documentTypes,
        ]);
    }

    public function review(
        Request $request,
        WorkerDocument $document,
        ReviewWorkerDocumentAction $action,
    ): RedirectResponse {
        Gate::authorize('worker_documents.review');

        $validated = $request->validate([
            'status' => ['required', Rule::in([WorkerDocumentStatus::Approved->value, WorkerDocumentStatus::Rejected->value])],
            'rejection_reason' => ['nullable', 'string', 'max:500'],
        ]);

        /** @var User $reviewer */
        $reviewer = $request->user();

        $action->execute(
            $document,
            $reviewer,
            WorkerDocumentStatus::from((string) $validated['status']),
            $validated['rejection_reason'] ?? null,
        );

        return back()->with('success', __('messages.document.review_saved'));
    }

    public function download(Request $request, WorkerDocument $document): StreamedResponse
    {
        Gate::authorize('worker_documents.review');

        if (! Storage::disk('local')->exists($document->storage_path)) {
            abort(404, 'Document file not found in private storage.');
        }

        activity('worker_verification')
            ->causedBy($request->user())
            ->performedOn($document)
            ->withProperties(['worker_id' => $document->worker_id])
            ->log('Accessed private worker document file');

        return Storage::disk('local')->response(
            $document->storage_path,
            $document->original_filename ?? basename($document->storage_path),
        );
    }

    public function storeType(Request $request): RedirectResponse
    {
        Gate::authorize('worker_document_types.manage');

        $validated = $this->validateType($request);
        $slug = $this->resolveTypeSlug($validated);

        WorkerDocumentType::query()->create([
            'name' => $validated['name'],
            'slug' => $slug,
            'description' => $validated['description'] ?? null,
            'is_required' => (bool) ($validated['is_required'] ?? true),
            'requires_expiry' => (bool) ($validated['requires_expiry'] ?? false),
            'is_active' => true,
            'sort_order' => (int) WorkerDocumentType::query()->max('sort_order') + 1,
        ]);

        return back()->with('success', __('messages.document.type_added'));
    }

    public function updateType(Request $request, WorkerDocumentType $documentType): RedirectResponse
    {
        Gate::authorize('worker_document_types.manage');

        $validated = $this->validateType($request, $documentType);
        $slug = $this->resolveTypeSlug($validated);

        $documentType->update([
            'name' => $validated['name'],
            'slug' => $slug,
            'description' => $validated['description'] ?? null,
            'is_required' => (bool) ($validated['is_required'] ?? $documentType->is_required),
            'requires_expiry' => (bool) ($validated['requires_expiry'] ?? $documentType->requires_expiry),
        ]);

        return back()->with('success', __('messages.document.type_updated'));
    }

    public function toggleType(WorkerDocumentType $documentType): RedirectResponse
    {
        Gate::authorize('worker_document_types.manage');

        $documentType->update([
            'is_active' => ! $documentType->is_active,
        ]);

        return back()->with('success', __('messages.document.type_status_updated'));
    }

    public function destroyType(WorkerDocumentType $documentType): RedirectResponse
    {
        Gate::authorize('worker_document_types.manage');

        if (WorkerDocument::query()->where('document_type_id', $documentType->id)->exists()) {
            return back()->with('error', __('messages.document.type_cannot_delete'));
        }

        $documentType->delete();

        return back()->with('success', __('messages.document.type_deleted'));
    }

    /**
     * @return array<string, mixed>
     */
    private function validateType(Request $request, ?WorkerDocumentType $documentType = null): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => [
                'nullable',
                'string',
                'max:64',
                Rule::unique('worker_document_types', 'slug')->ignore($documentType),
            ],
            'description' => ['nullable', 'string', 'max:500'],
            'is_required' => ['sometimes', 'boolean'],
            'requires_expiry' => ['sometimes', 'boolean'],
        ]);
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    private function resolveTypeSlug(array $validated): string
    {
        $slug = trim((string) ($validated['slug'] ?? ''));

        return $slug !== '' ? $slug : Str::slug((string) $validated['name'], '_');
    }
}
