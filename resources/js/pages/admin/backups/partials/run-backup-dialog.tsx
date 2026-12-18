import { router } from '@inertiajs/react';
import { useState } from 'react';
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
            title="Run Backup"
            description="Choose what to include in this backup archive."
            footer={
                <div className="flex items-center justify-end gap-2">
                    <AppButton
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={running}
                    >
                        Cancel
                    </AppButton>
                    <AppButton
                        type="button"
                        onClick={handleRunBackup}
                        disabled={running || (!includeDb && !includeFiles)}
                    >
                        {running ? 'Queueing...' : 'Start Backup'}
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
                        Database (SQL dump)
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
                        Backup Files (application &amp; uploads)
                    </Label>
                </div>
            </div>
        </AppDialog>
    );
}
