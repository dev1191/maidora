import { router } from '@inertiajs/react';
import { type ColumnDef } from '@tanstack/react-table';
import {
    Megaphone,
    MoreHorizontal,
    Pencil,
    Send,
    Trash2,
} from 'lucide-react';
import { useMemo } from 'react';
import {
    AppDataTable,
    type AppDataTableFeatures,
} from '@/components/app-datatable';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
                enableSorting: false,
                enableHiding: false,
                header: () => <div className="text-right">Actions</div>,
                cell: ({ row }) => {
                    const template = row.original;

                    return (
                        <div className="text-right">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8"
                                    >
                                        <span className="sr-only">
                                            Open menu
                                        </span>
                                        <MoreHorizontal className="size-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>
                                        Actions
                                    </DropdownMenuLabel>
                                    <DropdownMenuItem
                                        onClick={() =>
                                            router.post(
                                                `/admin/message-templates/${template.id}/broadcast`,
                                                {},
                                                { preserveScroll: true },
                                            )
                                        }
                                    >
                                        <Megaphone className="mr-2 size-4" />
                                        Broadcast
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onClick={() =>
                                            router.post(
                                                `/admin/message-templates/${template.id}/send-test`,
                                                {},
                                                { preserveScroll: true },
                                            )
                                        }
                                    >
                                        <Send className="mr-2 size-4" />
                                        Send Test
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onClick={() => onEdit(template)}
                                    >
                                        <Pencil className="mr-2 size-4" />
                                        Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={() =>
                                            router.delete(
                                                destroy.url(template.id),
                                                { preserveScroll: true },
                                            )
                                        }
                                    >
                                        <Trash2 className="mr-2 size-4" />
                                        Delete
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    );
                },
            },
        ],
        [onEdit],
    );

    return <AppDataTable columns={columns} data={templates} />;
}
