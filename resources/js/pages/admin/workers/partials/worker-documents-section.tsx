import { FileText, Plus, Trash2 } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppSelect } from '@/components/app-select';
import { AppUploader } from '@/components/app-uploader';
import { useTranslation } from 'react-i18next';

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
    const { t } = useTranslation('admin');

    return (
        <section className="space-y-4 rounded-xl border bg-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                    <h2 className="text-base font-semibold">
                        {t('workers.edit.documents.title')}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {t('workers.edit.documents.subtitle')}
                    </p>
                </div>
                <AppButton
                    type="button"
                    variant="outline"
                    size="sm"
                    icon={<Plus className="size-4" />}
                    onClick={onAdd}
                >
                    {t('workers.edit.documents.add_document')}
                </AppButton>
            </div>

            {documents.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-8 text-center">
                    <FileText className="mb-2 size-6 text-muted-foreground" />
                    <p className="text-sm font-medium">
                        {t('workers.edit.documents.no_documents')}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        {t('workers.edit.documents.no_documents_desc')}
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
                                label={t(
                                    'workers.edit.documents.document_type',
                                )}
                                placeholder={t(
                                    'workers.edit.documents.document_type_placeholder',
                                )}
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
                                label={t('workers.edit.documents.file')}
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
                                aria-label={t(
                                    'workers.edit.documents.remove_document',
                                )}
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
