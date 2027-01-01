import { Download, MoreHorizontal, Trash2 } from 'lucide-react';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { AppButton } from '@/components/app-button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export type BackupRow = {
    path: string;
    name: string;
    size_bytes: number;
    created_at: string;
};

export function formatBytes(bytes: number): string {
    if (bytes === 0) {
        return '0 B';
    }
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i] ?? 'B'}`;
}

export function getBackupColumns(
    onDelete: (backup: BackupRow) => void,
    t: any,
): AppDataTableColumnDef<BackupRow>[] {
    return [
        {
            accessorKey: 'name',
            header: t('backups.columns.filename'),
            cell: ({ row }) => (
                <span className="font-mono text-xs">{row.original.name}</span>
            ),
        },
        {
            accessorKey: 'size_bytes',
            header: t('backups.columns.size'),
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatBytes(row.original.size_bytes)}
                </span>
            ),
        },
        {
            accessorKey: 'created_at',
            header: t('backups.columns.created_at'),
            cell: ({ row }) => (
                <span className="tabular-nums">{row.original.created_at}</span>
            ),
        },
        {
            id: 'actions',
            header: () => (
                <div className="text-right">{t('backups.columns.actions')}</div>
            ),
            cell: ({ row }) => (
                <div className="flex justify-end">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <AppButton
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                aria-label={t(
                                    'backups.actions.aria_delete_actions',
                                )}
                            >
                                <MoreHorizontal className="size-4" />
                            </AppButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuItem asChild>
                                <a
                                    href={`/admin/backups/download?path=${encodeURIComponent(row.original.path)}`}
                                >
                                    <Download className="mr-2 size-4" />
                                    {t('backups.actions.download')}
                                </a>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onSelect={() => onDelete(row.original)}
                                className="text-destructive focus:text-destructive"
                            >
                                <Trash2 className="mr-2 size-4" />
                                {t('backups.actions.delete')}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            ),
        },
    ];
}
