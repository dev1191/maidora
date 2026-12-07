import { FileText, Plus, Trash2 } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppSelect } from '@/components/app-select';
import { AppUploader } from '@/components/app-uploader';

export type WorkerDocumentRow = {
    document_type_id: string;
    document_file: File | null;
};

type Props = {
    documents: WorkerDocumentRow[];
    documentTypes: Array<{ id: number; name: string }>;
    onAdd: () => void;
    onRemove: (idx: number) => void;
    onUpdate: (idx: number, patch: Partial<WorkerDocumentRow>) => void;
};

export function WorkerDocumentsSection({
    documents,
    documentTypes,
    onAdd,
    onRemove,
    onUpdate,
}: Props) {
    return (
        <section className="space-y-4 rounded-xl border bg-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                    <h2 className="text-base font-semibold">
                        Verification documents
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Attach Aadhaar, PAN, or background check files (JPG,
                        PNG, or PDF).
                    </p>
                </div>
                <AppButton
                    type="button"
                    variant="outline"
                    size="sm"
                    icon={<Plus className="size-4" />}
                    onClick={onAdd}
                >
                    Add document
                </AppButton>
            </div>

            {documents.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-8 text-center">
                    <FileText className="mb-2 size-6 text-muted-foreground" />
                    <p className="text-sm font-medium">
                        No documents attached yet
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Click &ldquo;Add document&rdquo; to upload one or more
                        IDs.
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {documents.map((doc, idx) => (
                        <div
                            key={idx}
                            className="grid items-end gap-3 rounded-lg border bg-background p-3 md:grid-cols-[1fr_1fr_auto]"
                        >
                            <AppSelect
                                label="Document type"
                                placeholder="Select type"
                                value={doc.document_type_id || undefined}
                                onValueChange={(val) =>
                                    onUpdate(idx, { document_type_id: val })
                                }
                                options={documentTypes.map((dt) => ({
                                    label: dt.name,
                                    value: String(dt.id),
                                }))}
                            />
                            <AppUploader
                                label="File"
                                value={doc.document_file}
                                accept=".jpg,.jpeg,.png,.pdf"
                                maxSizeMB={5}
                                onChange={(file) =>
                                    onUpdate(idx, { document_file: file })
                                }
                                required
                            />
                            <AppButton
                                type="button"
                                variant="ghost"
                                size="icon"
                                aria-label="Remove document"
                                onClick={() => onRemove(idx)}
                            >
                                <Trash2 className="size-4 text-muted-foreground" />
                            </AppButton>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
