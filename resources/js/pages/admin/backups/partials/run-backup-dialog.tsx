import { router } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppDialog } from '@/components/app-dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export function RunBackupDialog({
    open,
    onOpenChange,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const { t } = useTranslation('admin');
    const [includeDb, setIncludeDb] = useState(true);
    const [includeFiles, setIncludeFiles] = useState(true);
    const [running, setRunning] = useState(false);

    const handleRunBackup = () => {
        if (!includeDb && !includeFiles) {
            return;
        }

        setRunning(true);
        router.post(
            '/admin/backups/run',
            {
                only_db: includeDb && !includeFiles,
                only_files: includeFiles && !includeDb,
            },
            {
                preserveScroll: true,
                onSuccess: () => onOpenChange(false),
                onFinish: () => setRunning(false),
            },
        );
    };

    return (
        <AppDialog
            open={open}
            onOpenChange={onOpenChange}
            title={t('backups.run_dialog_title')}
            description={t('backups.run_dialog_description')}
            footer={
                <div className="flex items-center justify-end gap-2">
                    <AppButton
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={running}
                    >
                        {t('backups.btn_cancel')}
                    </AppButton>
                    <AppButton
                        type="button"
                        onClick={handleRunBackup}
                        disabled={running || (!includeDb && !includeFiles)}
                    >
                        {running
                            ? t('backups.btn_queueing')
                            : t('backups.btn_start')}
                    </AppButton>
                </div>
            }
        >
            <div className="space-y-4 py-2">
                <div className="flex items-center gap-3">
                    <Checkbox
                        id="backup-db"
                        checked={includeDb}
                        onCheckedChange={(checked) =>
                            setIncludeDb(checked === true)
                        }
                    />
                    <Label htmlFor="backup-db" className="cursor-pointer">
                        {t('backups.checkbox_db')}
                    </Label>
                </div>
                <div className="flex items-center gap-3">
                    <Checkbox
                        id="backup-files"
                        checked={includeFiles}
                        onCheckedChange={(checked) =>
                            setIncludeFiles(checked === true)
                        }
                    />
                    <Label htmlFor="backup-files" className="cursor-pointer">
                        {t('backups.checkbox_files')}
                    </Label>
                </div>
            </div>
        </AppDialog>
    );
}
