import { AppSelect } from '@/components/app-select';
import { useTranslation } from 'react-i18next';

type Props = {
    data: {
        home_zone_id: string;
        compensation_plan_id: string;
        approval_status: string;
        availability_status: string;
    };
    errors: Partial<Record<'home_zone_id', string>>;
    zones: Array<{ id: number; name: string }>;
    compensationPlans: Array<{ id: number; name: string }>;
    onChange: (
        field:
            | 'home_zone_id'
            | 'compensation_plan_id'
            | 'approval_status'
            | 'availability_status',
        value: string,
    ) => void;
};

export function WorkerOperationsSection({
    data,
    errors,
    zones,
    compensationPlans,
    onChange,
}: Props) {
    const { t } = useTranslation('admin');

    return (
        <section className="space-y-4 rounded-xl border bg-card p-6">
            <div className="space-y-1">
                <h2 className="text-base font-semibold">
                    {t('workers.edit.operations.title')}
                </h2>
                <p className="text-sm text-muted-foreground">
                    {t('workers.edit.operations.subtitle')}
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <AppSelect
                    id="worker-zone"
                    label={t('workers.edit.operations.home_zone')}
                    placeholder={t(
                        'workers.edit.operations.home_zone_placeholder',
                    )}
                    value={data.home_zone_id || undefined}
                    onValueChange={(val) => onChange('home_zone_id', val)}
                    options={zones.map((z) => ({
                        label: z.name,
                        value: String(z.id),
                    }))}
                    error={errors.home_zone_id}
                />
                <AppSelect
                    id="worker-plan"
                    label={t('workers.edit.operations.compensation_plan')}
                    placeholder={t(
                        'workers.edit.operations.compensation_plan_placeholder',
                    )}
                    value={data.compensation_plan_id || undefined}
                    onValueChange={(val) =>
                        onChange('compensation_plan_id', val)
                    }
                    options={compensationPlans.map((p) => ({
                        label: p.name,
                        value: String(p.id),
                    }))}
                />
                <AppSelect
                    id="worker-approval"
                    label={t('workers.edit.operations.approval_status')}
                    value={data.approval_status}
                    onValueChange={(val) => onChange('approval_status', val)}
                    options={[
                        {
                            label: t('workers.edit.operations.approved'),
                            value: 'approved',
                        },
                        {
                            label: t('workers.edit.operations.pending'),
                            value: 'pending',
                        },
                    ]}
                />
                <AppSelect
                    id="worker-availability"
                    label={t('workers.edit.operations.initial_availability')}
                    value={data.availability_status}
                    onValueChange={(val) =>
                        onChange('availability_status', val)
                    }
                    options={[
                        {
                            label: t('workers.edit.operations.offline'),
                            value: 'offline',
                        },
                        {
                            label: t('workers.edit.operations.online'),
                            value: 'online',
                        },
                    ]}
                />
            </div>
        </section>
    );
}
