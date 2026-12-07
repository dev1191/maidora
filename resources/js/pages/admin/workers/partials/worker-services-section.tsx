import { Check } from 'lucide-react';

type Props = {
    services: Array<{ id: number; name: string }>;
    selectedIds: number[];
    onToggle: (serviceId: number) => void;
};

export function WorkerServicesSection({
    services,
    selectedIds,
    onToggle,
}: Props) {
    return (
        <section className="space-y-4 rounded-xl border bg-card p-6">
            <div className="flex items-center justify-between gap-2">
                <div className="space-y-1">
                    <h2 className="text-base font-semibold">
                        Eligible services
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Select the services this worker is qualified to perform.
                    </p>
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                    {selectedIds.length} selected
                </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                {services.map((service) => {
                    const active = selectedIds.includes(service.id);
                    return (
                        <button
                            key={service.id}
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
                    );
                })}
            </div>
        </section>
    );
}
