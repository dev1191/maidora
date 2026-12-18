import { Head, Link, router } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import {
    AlertTriangle,
    Calendar,
    Edit,
    Plus,
    Trash2,
} from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppDatePicker } from '@/components/app-date-picker';
import { AppInput } from '@/components/app-input';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { assignments } from '@/routes/admin/compensation-plans/assignments';

type AssignmentRow = {
    id: number;
    worker_profile_id: number;
    compensation_plan_id: number;
    worker_name: string;
    worker_code: string | null;
    plan_name: string | null;
    plan_code: string | null;
    pay_model: string | null;
    effective_from: string;
    effective_to: string | null;
    notes: string | null;
};

type WorkerOption = {
    id: number;
    display_name: string;
    worker_code: string;
};

type PlanOption = {
    id: number;
    code: string;
    name: string;
    pay_model: string;
};

export default function AdminCompensationPlanAssignments({
    assignments,
    workers,
    plans,
}: {
    assignments: AssignmentRow[];
    workers: WorkerOption[];
    plans: PlanOption[];
}) {
    const [editingId, setEditingId] = useState<number | null>(null);

    const assignForm = useForm({
        worker_profile_id: workers[0]?.id ? String(workers[0].id) : '',
        compensation_plan_id: plans[0]?.id ? String(plans[0].id) : '',
        effective_from: new Date().toISOString().slice(0, 10),
        effective_to: '',
        notes: '',
    });

    const startEditing = (row: AssignmentRow) => {
        setEditingId(row.id);
        assignForm.setData({
            worker_profile_id: String(row.worker_profile_id),
            compensation_plan_id: String(row.compensation_plan_id),
            effective_from: row.effective_from,
            effective_to: row.effective_to ?? '',
            notes: row.notes ?? '',
        });
    };

    const cancelEditing = () => {
        setEditingId(null);
        assignForm.reset();
    };

    return (
        <>
            <Head title="Compensation Plan Assignments" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Worker Compensation Assignments
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Assign workers to compensation plans with effective date
                            ranges.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link
                            href={`/admin/compensation-plans`}
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                        >
                            <Calendar className="size-4" />
                            <span>Back to Plans</span>
                        </Link>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                {editingId !== null
                                    ? 'Edit Assignment'
                                    : 'Assign Plan to Worker'}
                            </CardTitle>
                            <CardDescription>
                                Assign a compensation plan to a worker for a
                                specific date range.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    if (editingId !== null) {
                                        assignForm.put(
                                            assignments.update.url(
                                                editingId,
                                            ),
                                            {
                                                preserveScroll: true,
                                                onSuccess: () =>
                                                    cancelEditing(),
                                            },
                                        );
                                        return;
                                    }
                                    assignForm.post(
                                        assignments.url(),
                                        {
                                            preserveScroll: true,
                                        },
                                    );
                                }}
                                className="grid gap-4 sm:grid-cols-2"
                            >
                                <div className="space-y-1.5">
                                    <Label htmlFor="worker_profile_id">
                                        Worker
                                    </Label>
                                    <select
                                        id="worker_profile_id"
                                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                                        value={
                                            assignForm.data.worker_profile_id
                                        }
                                        onChange={(e) =>
                                            assignForm.setData(
                                                'worker_profile_id',
                                                e.target.value,
                                            )
                                        }
                                        required
                                    >
                                        <option value="">Select worker</option>
                                        {workers.map((worker) => (
                                            <option
                                                key={worker.id}
                                                value={worker.id}
                                            >
                                                {worker.display_name} (
                                                {worker.worker_code})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="compensation_plan_id">
                                        Plan
                                    </Label>
                                    <select
                                        id="compensation_plan_id"
                                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                                        value={
                                            assignForm.data.compensation_plan_id
                                        }
                                        onChange={(e) =>
                                            assignForm.setData(
                                                'compensation_plan_id',
                                                e.target.value,
                                            )
                                        }
                                        required
                                    >
                                        <option value="">Select plan</option>
                                        {plans.map((plan) => (
                                            <option
                                                key={plan.id}
                                                value={plan.id}
                                            >
                                                {plan.name} ({plan.pay_model})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <AppDatePicker
                                    id="effective_from"
                                    label="Effective From"
                                    value={
                                        assignForm.data.effective_from
                                    }
                                    onChange={(val) =>
                                        assignForm.setData(
                                            'effective_from',
                                            val,
                                        )
                                    }
                                    error={
                                        assignForm.errors.effective_from
                                    }
                                    required
                                />
                                <AppDatePicker
                                    id="effective_to"
                                    label="Effective To (Optional)"
                                    value={
                                        assignForm.data.effective_to
                                    }
                                    onChange={(val) =>
                                        assignForm.setData('effective_to', val)
                                    }
                                    error={
                                        assignForm.errors.effective_to
                                    }
                                    clearable
                                />
                                <div className="space-y-1.5 sm:col-span-2">
                                    <Label htmlFor="notes">Notes</Label>
                                    <Input
                                        id="notes"
                                        value={assignForm.data.notes}
                                        onChange={(e) =>
                                            assignForm.setData(
                                                'notes',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Optional assignment note"
                                    />
                                </div>
                                <div className="flex items-center gap-2 sm:col-span-2">
                                    <AppButton
                                        type="submit"
                                        disabled={
                                            assignForm.processing
                                        }
                                    >
                                        {editingId !== null
                                            ? 'Save Changes'
                                            : 'Assign Plan'}
                                    </AppButton>
                                    {editingId !== null && (
                                        <AppButton
                                            type="button"
                                            variant="outline"
                                            onClick={cancelEditing}
                                        >
                                            Cancel
                                        </AppButton>
                                    )}
                                </div>
                            </form>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Active Assignments</CardTitle>
                            <CardDescription>
                                Active worker compensation plan assignments.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-border text-xs text-muted-foreground uppercase">
                                    <tr>
                                        <th className="py-2 pr-4">Worker</th>
                                        <th className="py-2 pr-4">Plan</th>
                                        <th className="py-2 pr-4">Effective From</th>
                                        <th className="py-2 pr-4">Effective To</th>
                                        <th className="py-2 pr-4">Notes</th>
                                        <th className="py-2 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {assignments.length === 0 ? (
                                        <tr>
                                            <td colSpan="6" className="py-8 text-center text-sm text-muted-foreground">
                                                No assignments yet. Create one on
                                                the left.
                                            </td>
                                        </tr>
                                    ) : (
                                        assignments.map((row) => (
                                            <tr key={row.id}>
                                                <td className="py-2.5 pr-4 font-medium">
                                                    {row.worker_name} (
                                                    {row.worker_code ?? '—'})
                                                </td>
                                                <td className="py-2.5 pr-4">
                                                    {row.plan_name} (
                                                    {row.plan_code})
                                                </td>
                                                <td className="py-2.5 pr-4 tabular-nums">
                                                    {row.effective_from}
                                                </td>
                                                <td className="py-2.5 pr-4 tabular-nums">
                                                    {row.effective_to ?? 'Ongoing'}
                                                </td>
                                                <td className="py-2.5 pr-4 text-muted-foreground">
                                                    {row.notes ?? '—'}
                                                </td>
                                                <td className="py-2.5 text-right">
                                                    <AppButton
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            startEditing(row)
                                                        }
                                                    >
                                                        Edit
                                                    </AppButton>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
