import { router } from '@inertiajs/react';
import { Pencil, Trash2 } from 'lucide-react';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    destroy as destroyType,
    toggle as toggleType,
} from '@/routes/admin/worker-document-types';
import type { DocTypeRow } from './document-type-form';

type DocumentTypeListPartialProps = {
    documentTypes: DocTypeRow[];
    editingTypeId: number | null;
    onEdit: (type: DocTypeRow) => void;
    onCancelEdit: () => void;
};

export function DocumentTypeListPartial({
    documentTypes,
    editingTypeId,
    onEdit,
    onCancelEdit,
}: DocumentTypeListPartialProps) {
    return (
        <Card className="lg:col-span-8">
            <CardHeader className="border-b border-border pb-4">
                <CardTitle>Document Types Catalogue</CardTitle>
                <CardDescription>
                    Manage active KYC requirements without code changes.
                </CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border">
                {documentTypes.length === 0 ? (
                    <div className="py-10 text-center text-sm text-muted-foreground">
                        No document types configured yet.
                    </div>
                ) : (
                    documentTypes.map((type) => {
                        const isEditing = editingTypeId === type.id;

                        return (
                            <div
                                key={type.id}
                                className={`flex flex-wrap items-center justify-between gap-4 py-3.5 text-sm first:pt-2 last:pb-0 ${
                                    isEditing
                                        ? 'rounded-[10px] bg-secondary/50 px-3'
                                        : ''
                                }`}
                            >
                                <div className="min-w-0 space-y-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-medium text-foreground">
                                            {type.name}
                                        </span>
                                        <Badge
                                            variant="outline"
                                            className="font-mono"
                                        >
                                            {type.slug}
                                        </Badge>
                                        {type.is_required && (
                                            <Badge variant="secondary">
                                                Required
                                            </Badge>
                                        )}
                                        {type.requires_expiry && (
                                            <Badge variant="outline">
                                                Expiry
                                            </Badge>
                                        )}
                                    </div>
                                    {type.description && (
                                        <p className="text-xs text-muted-foreground">
                                            {type.description}
                                        </p>
                                    )}
                                </div>

                                <div className="flex shrink-0 items-center gap-1.5">
                                    <AppButton
                                        type="button"
                                        size="sm"
                                        variant={
                                            type.is_active
                                                ? 'secondary'
                                                : 'outline'
                                        }
                                        onClick={() =>
                                            router.patch(
                                                toggleType.url(type.id),
                                                {},
                                                { preserveScroll: true },
                                            )
                                        }
                                        className="h-8"
                                    >
                                        {type.is_active ? 'Active' : 'Inactive'}
                                    </AppButton>
                                    <AppButton
                                        type="button"
                                        variant={
                                            isEditing ? 'default' : 'ghost'
                                        }
                                        size="icon"
                                        onClick={() => onEdit(type)}
                                        aria-label="Edit Document Type"
                                    >
                                        <Pencil className="size-4" />
                                    </AppButton>
                                    <AppAlertDialog
                                        title="Delete document type?"
                                        description={`Are you sure you want to delete "${type.name}"? This action cannot be undone.`}
                                        onConfirm={() => {
                                            if (isEditing) {
                                                onCancelEdit();
                                            }
                                            router.delete(
                                                destroyType.url(type.id),
                                                { preserveScroll: true },
                                            );
                                        }}
                                        trigger={
                                            <AppButton
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                aria-label="Delete Document Type"
                                                className="text-destructive hover:bg-destructive/10 hover:text-destructive active:bg-destructive/20"
                                            >
                                                <Trash2 className="size-4" />
                                            </AppButton>
                                        }
                                    />
                                </div>
                            </div>
                        );
                    })
                )}
            </CardContent>
        </Card>
    );
}
