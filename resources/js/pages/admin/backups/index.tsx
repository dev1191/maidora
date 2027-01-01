import { Head, router } from '@inertiajs/react';
import { HardDriveDownload, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppInput } from '@/components/app-input';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { type BackupRow, getBackupColumns } from './partials/backup-columns';
import { RunBackupDialog } from './partials/run-backup-dialog';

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
    const { t } = useTranslation('admin');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<BackupRow | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [search, setSearch] = useState(filters.search ?? '');

    const columns = useMemo(
        () => getBackupColumns((backup) => setDeleteTarget(backup), t),
        [t],
    );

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

    return (
        <>
            <Head title={t('backups.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            {t('backups.title')}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('backups.subtitle_start')}
                            <code className="rounded bg-muted px-1 py-0.5 text-xs">
                                {disk}/{backupName}
                            </code>
                            {t('backups.subtitle_end')}
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Badge variant="secondary">
                            {t('backups.total', { count: backups.total })}
                        </Badge>
                        <AppButton
                            type="button"
                            onClick={() => setDialogOpen(true)}
                        >
                            <HardDriveDownload className="mr-2 size-4" />
                            {t('backups.btn_run')}
                        </AppButton>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>{t('backups.existing')}</CardTitle>
                        <CardDescription>
                            {t('backups.subtitle_existing')}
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
                                    <Search className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <AppInput
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        placeholder="Search archives..."
                                        className="pl-9"
                                    />
                                </form>
                            }
                            emptyMessage={t('backups.empty')}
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
                title={t('backups.dialog.delete_title')}
                description={
                    deleteTarget
                        ? t('backups.dialog.delete_confirm', {
                              name: deleteTarget.name,
                          })
                        : undefined
                }
                loading={deleting}
                onConfirm={handleConfirmDelete}
            />
        </>
    );
}
