import { Link } from '@inertiajs/react';
import { ShieldCheck, UserPlus } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { index } from '@/routes/admin/workers';
import { useTranslation } from 'react-i18next';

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
    const { t } = useTranslation('admin');

    return (
        <aside className="space-y-4 rounded-xl border bg-card p-6 lg:sticky lg:top-6">
            <div className="flex items-center gap-2.5 border-b pb-4">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <UserPlus className="size-4" />
                </div>
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                        {displayName || t('workers.edit.summary.new_worker')}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                        {phone || t('workers.edit.summary.phone_not_set')}
                    </p>
                </div>
            </div>

            <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">
                        {t('workers.edit.summary.zone')}
                    </dt>
                    <dd className="font-medium">{zoneName}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">
                        {t('workers.edit.summary.plan')}
                    </dt>
                    <dd className="font-medium">{planName}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">
                        {t('workers.edit.summary.status')}
                    </dt>
                    <dd className="font-medium capitalize">{approvalStatus}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">
                        {t('workers.edit.summary.services')}
                    </dt>
                    <dd className="font-medium">{servicesCount}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">
                        {t('workers.edit.summary.documents')}
                    </dt>
                    <dd className="font-medium">{documentsCount}</dd>
                </div>
            </dl>

            <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 shrink-0 text-primary" />
                <span>
                    {t('workers.edit.summary.documents_approved_note')}
                </span>
            </div>

            <div className="flex flex-col gap-2 pt-2">
                <AppButton
                    type="submit"
                    className="w-full"
                    loading={processing}
                    loadingText={
                        mode === 'create'
                            ? t('workers.edit.summary.creating')
                            : t('workers.edit.summary.updating')
                    }
                >
                    {mode === 'create'
                        ? t('workers.edit.summary.create_worker')
                        : t('workers.edit.summary.update_worker')}
                </AppButton>
                <AppButton variant="outline" className="w-full" asChild>
                    <Link href={index().url}>
                        {t('workers.edit.summary.cancel')}
                    </Link>
                </AppButton>
            </div>
        </aside>
    );
}
