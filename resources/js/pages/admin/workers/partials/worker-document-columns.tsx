import { Link, router } from '@inertiajs/react';
import {
    CheckCircle2,
    ExternalLink,
    MoreHorizontal,
    XCircle,
} from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { download, review } from '@/routes/admin/worker-documents';
import { show as showWorker } from '@/routes/admin/workers';

export type DocumentRow = {
    id: number;
    worker_id: number;
    worker_code: string | null;
    worker_name: string | null;
    document_type_name: string | null;
    original_filename: string | null;
    document_number: string | null;
    expires_at: string | null;
    status: string;
    rejection_reason: string | null;
    reviewed_by: string | null;
    created_at: string | null;
};

export function createWorkerDocumentColumns({
    onReject,
}: {
    onReject: (doc: DocumentRow) => void;
}): AppDataTableColumnDef<DocumentRow>[] {
    return [
        {
            accessorKey: 'worker_name',
            header: 'Worker',
            cell: ({ row }) => (
                <div>
                    <Link
                        href={showWorker(row.original.worker_id)}
                        className="font-medium text-foreground hover:underline"
                    >
                        {row.original.worker_name ?? 'Worker'}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                        {row.original.worker_code ?? '—'}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'document_type_name',
            header: 'Document',
            cell: ({ row }) => (
                <div>
                    <p className="font-medium text-foreground">
                        {row.original.document_type_name ?? 'Document'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        {row.original.original_filename ?? '—'}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'expires_at',
            header: 'Expires',
            cell: ({ row }) => (
                <span className="text-sm text-muted-foreground tabular-nums">
                    {row.original.expires_at ?? '—'}
                </span>
            ),
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const doc = row.original;

                return (
                    <div className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-8"
                                >
                                    <span className="sr-only">Open menu</span>
                                    <MoreHorizontal className="size-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem asChild>
                                    <a
                                        href={download.url(doc.id)}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <ExternalLink className="mr-2 size-4" />
                                        Open
                                    </a>
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() =>
                                        router.patch(
                                            review.url(doc.id),
                                            { status: 'approved' },
                                            { preserveScroll: true },
                                        )
                                    }
                                >
                                    <CheckCircle2 className="mr-2 size-4" />
                                    Approve
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    variant="destructive"
                                    onClick={() => onReject(doc)}
                                >
                                    <XCircle className="mr-2 size-4" />
                                    Reject
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
