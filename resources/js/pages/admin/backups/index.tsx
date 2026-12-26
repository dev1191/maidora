import { Head, router } from '@inertiajs/react';
import { Download, HardDriveDownload, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import {
    AppDataTable,
    type AppDataTableColumnDef,
} from '@/components/app-datatable';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { RunBackupDialog } from './partials/run-backup-dialog';

type BackupRow = {
    path: string;
    name: string;
    size_bytes: number;
    created_at: string;
};

function formatBytes(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i] ?? 'B'}`;
}

export default function AdminBackupsIndex({
    backups,
    disk,
    backupName,
    filters,
}: {
    backups: PaginatedResponse<BackupRow>;
    disk: string;
    backupName: string;
    filters: { search?: string };
}) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<BackupRow | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [search, setSearch] = useState(filters.search ?? '');

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        router.get(
            '/admin/backups',
            search.trim() ? { search: search.trim() } : {},
            { preserveState: true, replace: true },
        );
    };

    const handleConfirmDelete = () => {
        if (!deleteTarget) {
            return;
        }

        setDeleting(true);
        router.delete('/admin/backups', {
            data: { path: deleteTarget.path },
            preserveScroll: true,
            onSuccess: () => setDeleteTarget(null),
            onFinish: () => setDeleting(false),
        });
    };

    const columns: AppDataTableColumnDef<BackupRow>[] = [
        {
            accessorKey: 'name',
            header: 'Filename',
            cell: ({ row }) => (
                <span className="font-mono text-xs">{row.original.name}</span>
            ),
        },
        {
            accessorKey: 'size_bytes',
            header: 'Size',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatBytes(row.original.size_bytes)}
                </span>
            ),
        },
        {
            accessorKey: 'created_at',
            header: 'Created At',
            cell: ({ row }) => (
                <span className="tabular-nums">{row.original.created_at}</span>
            ),
        },
        {
            id: 'actions',
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => (
                <div className="flex items-center justify-end gap-2">
                    <a
                        href={`/admin/backups/download?path=${encodeURIComponent(row.original.path)}`}
                        className="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent hover:text-accent-foreground"
                    >
                        <Download className="mr-1.5 size-3.5" />
                        Download
                    </a>
                    <AppButton
                        type="button"
                        size="sm"
                        variant="destructive"
                        onClick={() => setDeleteTarget(row.original)}
                    >
                        <Trash2 className="mr-1.5 size-3.5" />
                        Delete
                    </AppButton>
                </div>
            ),
        },
    ];

    return (
        <>
            <Head title="Backups" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Database &amp; File Backups
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Super Admin only. Archives are stored on disk{' '}
                            <code className="rounded bg-muted px-1 py-0.5 text-xs">
                                {disk}/{backupName}
                            </code>{' '}
                            and run daily at 01:30.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Badge variant="secondary">
                            {backups.total} archives
                        </Badge>
                        <AppButton
                            type="button"
                            onClick={() => setDialogOpen(true)}
                        >
                            <HardDriveDownload className="mr-2 size-4" />
                            Run Backup Now
                        </AppButton>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Backup Archives</CardTitle>
                        <CardDescription>
                            Download or remove stored zip archives.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={backups.data}
                            paginated={backups}
                            toolbar={
                                <form
                                    onSubmit={handleSearch}
                                    className="relative w-full min-w-[260px] sm:max-w-xs"
                                >
                                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        placeholder="Search archives..."
                                        className="h-10 rounded-[10px] bg-background pl-9"
                                    />
                                </form>
                            }
                            emptyMessage="No backups found yet. Click &ldquo;Run Backup Now&rdquo; to create one."
                        />
                    </CardContent>
                </Card>
            </div>

            <RunBackupDialog open={dialogOpen} onOpenChange={setDialogOpen} />

            <AppAlertDialog
                open={deleteTarget !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeleteTarget(null);
                    }
                }}
                title="Delete Backup"
                description={
                    deleteTarget
                        ? `Are you sure you want to delete "${deleteTarget.name}"? This action cannot be undone.`
                        : undefined
                }
                loading={deleting}
                onConfirm={handleConfirmDelete}
            />
        </>
    );
}
