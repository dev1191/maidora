import { AppSelect } from '@/components/app-select';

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
    return (
        <section className="space-y-4 rounded-xl border bg-card p-6">
            <div className="space-y-1">
                <h2 className="text-base font-semibold">
                    Operations &amp; compensation
                </h2>
                <p className="text-sm text-muted-foreground">
                    Assign home zone, initial approval state, and payout tier.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <AppSelect
                    id="worker-zone"
                    label="Home zone"
                    placeholder="Select home zone"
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
                    label="Compensation plan"
                    placeholder="Select plan"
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
                    label="Approval status"
                    value={data.approval_status}
                    onValueChange={(val) => onChange('approval_status', val)}
                    options={[
                        { label: 'Approved', value: 'approved' },
                        { label: 'Pending', value: 'pending' },
                    ]}
                />
                <AppSelect
                    id="worker-availability"
                    label="Initial availability"
                    value={data.availability_status}
                    onValueChange={(val) =>
                        onChange('availability_status', val)
                    }
                    options={[
                        { label: 'Offline', value: 'offline' },
                        { label: 'Online', value: 'online' },
                    ]}
                />
            </div>
        </section>
    );
}
