import { Head } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type {
    AssignmentRow,
    PlanRow,
    WorkerOption,
} from './partials/compensation-types';
import { PayModelGuide } from './partials/pay-model-guide';
import { createPlanColumns } from './partials/plan-columns';
import { PlanFormDrawer } from './partials/plan-form-drawer';

export default function AdminCompensationPlansIndex({
    plans,
    payModels,
}: {
    plans: PlanRow[];
    assignments: AssignmentRow[];
    workers: WorkerOption[];
    payModels: string[];
}) {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [editingPlan, setEditingPlan] = useState<PlanRow | null>(null);

    const columns = useMemo(
        () =>
            createPlanColumns((plan) => {
                setEditingPlan(plan);
                setDrawerOpen(true);
            }),
        [],
    );

    return (
        <>
            <Head title="Compensation Plans" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Compensation Plans
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Configure hourly, per-shift, per-booking, and hybrid
                            worker pay models.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Badge variant="secondary">{plans.length} plans</Badge>
                        <AppButton
                            type="button"
                            onClick={() => {
                                setEditingPlan(null);
                                setDrawerOpen(true);
                            }}
                        >
                            <Plus className="mr-1.5 size-4" />
                            New Plan
                        </AppButton>
                    </div>
                </div>

                <PayModelGuide />

                <Card>
                    <CardHeader>
                        <CardTitle>Active Plans</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={plans}
                            emptyMessage="No compensation plans configured yet."
                        />
                    </CardContent>
                </Card>
            </div>

            <PlanFormDrawer
                open={drawerOpen}
                plan={editingPlan}
                payModels={payModels}
                onClose={() => {
                    setDrawerOpen(false);
                    setEditingPlan(null);
                }}
            />
        </>
    );
}
