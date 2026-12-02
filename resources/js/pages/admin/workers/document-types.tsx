import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { dashboard } from '@/routes/admin';
import {
    index as typesIndex,
    store as storeType,
    update as updateType,
} from '@/routes/admin/worker-document-types';
import { index as documentsIndex } from '@/routes/admin/worker-documents';
import {
    DEFAULT_DOC_TYPE_FORM,
    type DocTypeFormState,
    type DocTypeRow,
    DocumentTypeFormPartial,
} from './partials/document-type-form';
import { DocumentTypeListPartial } from './partials/document-type-list';

export default function WorkerDocumentTypesIndex({
    documentTypes,
}: {
    documentTypes: DocTypeRow[];
}) {
    const [editingTypeId, setEditingTypeId] = useState<number | null>(null);
    const form = useForm<DocTypeFormState>(DEFAULT_DOC_TYPE_FORM);

    const editingType =
        editingTypeId !== null
            ? (documentTypes.find((type) => type.id === editingTypeId) ?? null)
            : null;

    function startEdit(type: DocTypeRow) {
        setEditingTypeId(type.id);
        form.setData({
            name: type.name,
            slug: type.slug,
            description: type.description ?? '',
            is_required: type.is_required,
            requires_expiry: type.requires_expiry,
        });
        form.clearErrors();
    }

    function cancelEdit() {
        setEditingTypeId(null);
        form.setData(DEFAULT_DOC_TYPE_FORM);
        form.clearErrors();
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingType) {
            form.put(updateType.url(editingType.id), {
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            });
            return;
        }

        form.post(storeType().url, {
            preserveScroll: true,
            onSuccess: () => cancelEdit(),
        });
    }

    return (
        <>
            <Head title="Document Types" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Worker Document Types
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Configure KYC document requirements for worker
                            onboarding and verification.
                        </p>
                    </div>
                    <Badge variant="secondary" className="tabular-nums">
                        {documentTypes.length} types
                    </Badge>
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-12">
                    <DocumentTypeFormPartial
                        form={form}
                        editingType={editingType}
                        onSubmit={handleSubmit}
                        onCancelEdit={cancelEdit}
                    />

                    <DocumentTypeListPartial
                        documentTypes={documentTypes}
                        editingTypeId={editingType?.id ?? null}
                        onEdit={startEdit}
                        onCancelEdit={cancelEdit}
                    />
                </div>
            </div>
        </>
    );
}

WorkerDocumentTypesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Document Review', href: documentsIndex() },
        { title: 'Document Types', href: typesIndex() },
    ],
};
