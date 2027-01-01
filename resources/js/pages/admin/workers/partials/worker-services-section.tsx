import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

type Props = {
    services: Array<{
        id: number;
        name: string;
        eligibility_status?: string;
    }>;
    selectedIds: number[];
    onToggle: (serviceId: number) => void;
    onReview?: (serviceId: number, status: string) => void;
};

export function WorkerServicesSection({
    services,
    selectedIds,
    onToggle,
    onReview,
}: Props) {
    const { t } = useTranslation('admin');

    return (
        <section className="space-y-4 rounded-xl border bg-card p-6">
            <div className="flex items-center justify-between gap-2">
                <div className="space-y-1">
                    <h2 className="text-base font-semibold">
                        {t('workers.edit.services.title')}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {t('workers.edit.services.subtitle')}
                    </p>
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                    {t('workers.edit.services.selected', {
                        count: selectedIds.length,
                    })}
                </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                {services.map((service) => {
                    const active = selectedIds.includes(service.id);
                    return (
                        <div key={service.id} className="flex flex-col gap-2">
                            <button
                                key={`${service.id}-toggle`}
                                type="button"
                                onClick={() => onToggle(service.id)}
                                className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                                    active
                                        ? 'border-primary bg-primary/5 font-medium text-foreground'
                                        : 'border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                                }`}
                            >
                                <span className="truncate">{service.name}</span>
                                {active && (
                                    <Check className="size-4 shrink-0 text-primary" />
                                )}
                            </button>
                            {service.eligibility_status && (
                                <div className="flex items-center justify-between gap-2 pt-1">
                                    <span className="text-xs font-medium text-muted-foreground">
                                        {t('workers.edit.services.eligibility')}
                                    </span>
                                    <span className="text-xs">
                                        {service.eligibility_status}
                                    </span>
                                    <div className="flex gap-1">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onReview?.(
                                                    service.id,
                                                    'approved',
                                                )
                                            }
                                            className="rounded border border-green-100 bg-green-50 px-2 py-1 text-xs text-green-700 hover:bg-green-100"
                                        >
                                            {t('workers.edit.services.approve')}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onReview?.(
                                                    service.id,
                                                    'rejected',
                                                )
                                            }
                                            className="rounded border border-red-100 bg-red-50 px-2 py-1 text-xs text-red-700 hover:bg-red-100"
                                        >
                                            {t('workers.edit.services.reject')}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
