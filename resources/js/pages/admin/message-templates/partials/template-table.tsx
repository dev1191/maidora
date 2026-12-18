import { router } from '@inertiajs/react';
import { type ColumnDef } from '@tanstack/react-table';
import { Pencil, Trash2 } from 'lucide-react';
import { useMemo } from 'react';
import { AppButton } from '@/components/app-button';
import {
    AppDataTable,
    type AppDataTableFeatures,
} from '@/components/app-datatable';
import { destroy, toggle } from '@/routes/admin/message-templates';
import { CHANNEL_LABELS, type NotificationTemplateItem } from './template-form';

type Props = {
    templates: NotificationTemplateItem[];
    onEdit: (item: NotificationTemplateItem) => void;
};

export function TemplateTable({ templates, onEdit }: Props) {
    const columns = useMemo<
        ColumnDef<AppDataTableFeatures, NotificationTemplateItem>[]
    >(
        () => [
            {
                accessorKey: 'name',
                header: 'Key / Name',
                cell: ({ row }) => (
                    <div>
                        <p className="font-medium">{row.original.name}</p>
                        <p className="font-mono text-xs text-muted-foreground">
                            {row.original.key}
                        </p>
                    </div>
                ),
            },
            {
                accessorKey: 'channel',
                header: 'Channel',
                cell: ({ row }) =>
                    CHANNEL_LABELS[row.original.channel] ??
                    row.original.channel,
            },
            {
                accessorKey: 'subject',
                header: 'Subject',
                cell: ({ row }) => row.original.subject ?? '—',
            },
            {
                accessorKey: 'is_active',
                header: 'Status',
                cell: ({ row }) => (
                    <button
                        type="button"
                        onClick={() =>
                            router.patch(
                                toggle.url(row.original.id),
                                {},
                                { preserveScroll: true },
                            )
                        }
                    >
                        <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                row.original.is_active
                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                                    : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                            }`}
                        >
                            {row.original.is_active ? 'Active' : 'Inactive'}
                        </span>
                    </button>
                ),
            },
            {
                id: 'actions',
                header: '',
                cell: ({ row }) => (
                    <div className="flex items-center justify-end gap-2">
                        <AppButton
                            size="sm"
                            variant="outline"
                            onClick={() =>
                                router.post(
                                    `/admin/message-templates/${row.original.id}/broadcast`,
                                    {},
                                    { preserveScroll: true },
                                )
                            }
                        >
                            Broadcast
                        </AppButton>
                        <AppButton
                            size="sm"
                            variant="outline"
                            onClick={() =>
                                router.post(
                                    `/admin/message-templates/${row.original.id}/send-test`,
                                    {},
                                    { preserveScroll: true },
                                )
                            }
                        >
                            Send Test
                        </AppButton>
                        <AppButton
                            size="sm"
                            variant="ghost"
                            aria-label="Edit template"
                            onClick={() => onEdit(row.original)}
                        >
                            <Pencil className="size-4" />
                        </AppButton>
                        <AppButton
                            size="sm"
                            variant="ghost"
                            aria-label="Delete template"
                            onClick={() =>
                                router.delete(destroy.url(row.original.id), {
                                    preserveScroll: true,
                                })
                            }
                        >
                            <Trash2 className="size-4 text-destructive" />
                        </AppButton>
                    </div>
                ),
            },
        ],
        [onEdit],
    );

    return <AppDataTable columns={columns} data={templates} />;
}
