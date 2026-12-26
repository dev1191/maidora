import { Link } from '@inertiajs/react';
import { ShieldCheck, UserPlus } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { index } from '@/routes/admin/workers';

type Props = {
    mode: 'create' | 'edit';
    displayName: string;
    phone: string;
    zoneName: string;
    planName: string;
    approvalStatus: string;
    servicesCount: number;
    documentsCount: number;
    processing: boolean;
};

export function WorkerSummarySidebar({
    mode,
    displayName,
    phone,
    zoneName,
    planName,
    approvalStatus,
    servicesCount,
    documentsCount,
    processing,
}: Props) {
    return (
        <aside className="space-y-4 rounded-xl border bg-card p-6 lg:sticky lg:top-6">
            <div className="flex items-center gap-2.5 border-b pb-4">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <UserPlus className="size-4" />
                </div>
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                        {displayName || 'New worker'}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                        {phone || 'Phone not set'}
                    </p>
                </div>
            </div>

            <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">Zone</dt>
                    <dd className="font-medium">{zoneName}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">Plan</dt>
                    <dd className="font-medium">{planName}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">Status</dt>
                    <dd className="font-medium capitalize">{approvalStatus}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">Services</dt>
                    <dd className="font-medium">{servicesCount}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">Documents</dt>
                    <dd className="font-medium">{documentsCount}</dd>
                </div>
            </dl>

            <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 shrink-0 text-primary" />
                <span>Uploaded documents are marked approved on creation.</span>
            </div>

            <div className="flex flex-col gap-2 pt-2">
                <AppButton
                    type="submit"
                    className="w-full"
                    loading={processing}
                    loadingText={
                        mode === 'create'
                            ? 'Creating worker...'
                            : 'Updating worker...'
                    }
                >
                    {mode === 'create' ? 'Create worker' : 'Update worker'}
                </AppButton>
                <AppButton variant="outline" className="w-full" asChild>
                    <Link href={index().url}>Cancel</Link>
                </AppButton>
            </div>
        </aside>
    );
}
