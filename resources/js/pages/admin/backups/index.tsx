import { Head, router } from '@inertiajs/react';
import { Download, HardDriveDownload, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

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
}: {
    backups: BackupRow[];
    disk: string;
    backupName: string;
}) {
    const [running, setRunning] = useState(false);

    const handleRunBackup = () => {
        setRunning(true);
        router.post(
            '/admin/backups/run',
            {},
            {
                preserveScroll: true,
                onFinish: () => setRunning(false),
            },
        );
    };

    const handleDelete = (path: string, name: string) => {
        if (!confirm(`Delete backup "${name}"?`)) {
            return;
        }

        router.delete('/admin/backups', {
            data: { path },
            preserveScroll: true,
        });
    };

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
                            {backups.length} archives
                        </Badge>
                        <AppButton
                            type="button"
                            onClick={handleRunBackup}
                            disabled={running}
                        >
                            <HardDriveDownload className="mr-2 size-4" />
                            {running ? 'Queueing...' : 'Run Backup Now'}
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
                    <CardContent className="overflow-x-auto">
                        {backups.length === 0 ? (
                            <p className="py-6 text-center text-sm text-muted-foreground">
                                No backups found yet. Click &ldquo;Run Backup
                                Now&rdquo; to create one.
                            </p>
                        ) : (
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-border text-xs text-muted-foreground uppercase">
                                    <tr>
                                        <th className="py-2 pr-4">Filename</th>
                                        <th className="py-2 pr-4">Size</th>
                                        <th className="py-2 pr-4">
                                            Created At
                                        </th>
                                        <th className="py-2 text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {backups.map((backup) => (
                                        <tr key={backup.path}>
                                            <td className="py-2.5 pr-4 font-mono text-xs">
                                                {backup.name}
                                            </td>
                                            <td className="py-2.5 pr-4 tabular-nums">
                                                {formatBytes(backup.size_bytes)}
                                            </td>
                                            <td className="py-2.5 pr-4 tabular-nums">
                                                {backup.created_at}
                                            </td>
                                            <td className="py-2.5 text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    <a
                                                        href={`/admin/backups/download?path=${encodeURIComponent(backup.path)}`}
                                                        className="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent hover:text-accent-foreground"
                                                    >
                                                        <Download className="mr-1.5 size-3.5" />
                                                        Download
                                                    </a>
                                                    <AppButton
                                                        type="button"
                                                        size="sm"
                                                        variant="destructive"
                                                        onClick={() =>
                                                            handleDelete(
                                                                backup.path,
                                                                backup.name,
                                                            )
                                                        }
                                                    >
                                                        <Trash2 className="mr-1.5 size-3.5" />
                                                        Delete
                                                    </AppButton>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
