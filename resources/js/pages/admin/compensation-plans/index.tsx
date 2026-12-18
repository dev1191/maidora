import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDatePicker } from '@/components/app-date-picker';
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
import { assign, store, update } from '@/routes/admin/compensation-plans';

type PlanRow = {
    id: number;
    code: string;
    name: string;
    pay_model: string;
    currency: string;
    hourly_rate_minor: number;
    per_booking_flat_minor: number;
    per_booking_percent_bps: number;
    per_shift_flat_minor: number;
    active: boolean;
    assignments_count: number;
};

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

export default function AdminCompensationPlansIndex({
    plans,
    assignments,
    workers,
    payModels,
}: {
    plans: PlanRow[];
    assignments: AssignmentRow[];
    workers: WorkerOption[];
    payModels: string[];
}) {
    const [editingPlanId, setEditingPlanId] = useState<number | null>(null);

    const planForm = useForm({
        code: '',
        name: '',
        pay_model: payModels[0] ?? 'hourly',
        currency: 'NPR',
        hourly_rate_minor: 0,
        per_booking_flat_minor: 0,
        per_booking_percent_bps: 0,
        per_shift_flat_minor: 0,
    });

    const startEditing = (plan: PlanRow) => {
        setEditingPlanId(plan.id);
        planForm.setData({
            code: plan.code,
            name: plan.name,
            pay_model: plan.pay_model,
            currency: plan.currency,
            hourly_rate_minor: plan.hourly_rate_minor,
            per_booking_flat_minor: plan.per_booking_flat_minor,
            per_booking_percent_bps: plan.per_booking_percent_bps,
            per_shift_flat_minor: plan.per_shift_flat_minor,
        });
    };

    const cancelEditing = () => {
        setEditingPlanId(null);
        planForm.reset();
    };

    const [editingAssignmentId, setEditingAssignmentId] = useState<
        number | null
    >(null);

    const assignForm = useForm({
        worker_profile_id: workers[0]?.id ? String(workers[0].id) : '',
        compensation_plan_id: plans[0]?.id ? String(plans[0].id) : '',
        effective_from: new Date().toISOString().slice(0, 10),
        effective_to: '',
        notes: '',
    });

    const startEditingAssignment = (row: AssignmentRow) => {
        setEditingAssignmentId(row.id);
        assignForm.setData({
            worker_profile_id: String(row.worker_profile_id),
            compensation_plan_id: String(row.compensation_plan_id),
            effective_from: row.effective_from,
            effective_to: row.effective_to ?? '',
            notes: row.notes ?? '',
        });
    };

    const cancelEditingAssignment = () => {
        setEditingAssignmentId(null);
        assignForm.reset();
    };

    const formatMinor = (minor: number, currency: string) =>
        `${currency} ${(minor / 100).toFixed(2)}`;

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
                            Configure hourly, per-booking, per-shift, and hybrid
                            worker pay models with non-overlapping effective
                            dates.
                        </p>
                    </div>
                    <Badge variant="secondary">{plans.length} plans</Badge>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                {editingPlanId !== null
                                    ? 'Edit Compensation Plan'
                                    : 'Create Compensation Plan'}
                            </CardTitle>
                            <CardDescription>
                                Amounts are stored in minor units (e.g. 50000 =
                                500.00).
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    if (editingPlanId !== null) {
                                        planForm.put(update.url(editingPlanId), {
                                            preserveScroll: true,
                                            onSuccess: () => cancelEditing(),
                                        });
                                        return;
                                    }
                                    planForm.post(store.url(), {
                                        preserveScroll: true,
                                        onSuccess: () => planForm.reset(),
                                    });
                                }}
                                className="grid gap-4 sm:grid-cols-2"
                            >
                                <div className="space-y-1.5">
                                    <Label htmlFor="code">Code</Label>
                                    <Input
                                        id="code"
                                        value={planForm.data.code}
                                        onChange={(e) =>
                                            planForm.setData(
                                                'code',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="HOURLY_STD"
                                        required
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="name">Plan Name</Label>
                                    <Input
                                        id="name"
                                        value={planForm.data.name}
                                        onChange={(e) =>
                                            planForm.setData(
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Standard Hourly"
                                        required
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="pay_model">Pay Model</Label>
                                    <select
                                        id="pay_model"
                                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                                        value={planForm.data.pay_model}
                                        onChange={(e) =>
                                            planForm.setData(
                                                'pay_model',
                                                e.target.value,
                                            )
                                        }
                                    >
                                        {payModels.map((model) => (
                                            <option key={model} value={model}>
                                                {model}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="currency">Currency</Label>
                                    <Input
                                        id="currency"
                                        maxLength={3}
                                        value={planForm.data.currency}
                                        onChange={(e) =>
                                            planForm.setData(
                                                'currency',
                                                e.target.value.toUpperCase(),
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="hourly_rate_minor">
                                        Hourly Rate (minor)
                                    </Label>
                                    <Input
                                        id="hourly_rate_minor"
                                        type="number"
                                        min={0}
                                        value={planForm.data.hourly_rate_minor}
                                        onChange={(e) =>
                                            planForm.setData(
                                                'hourly_rate_minor',
                                                Number(e.target.value),
                                            )
                                        }
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="per_shift_flat_minor">
                                        Per Shift Flat (minor)
                                    </Label>
                                    <Input
                                        id="per_shift_flat_minor"
                                        type="number"
                                        min={0}
                                        value={
                                            planForm.data.per_shift_flat_minor
                                        }
                                        onChange={(e) =>
                                            planForm.setData(
                                                'per_shift_flat_minor',
                                                Number(e.target.value),
                                            )
                                        }
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="per_booking_flat_minor">
                                        Per Booking Flat (minor)
                                    </Label>
                                    <Input
                                        id="per_booking_flat_minor"
                                        type="number"
                                        min={0}
                                        value={
                                            planForm.data.per_booking_flat_minor
                                        }
                                        onChange={(e) =>
                                            planForm.setData(
                                                'per_booking_flat_minor',
                                                Number(e.target.value),
                                            )
                                        }
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="per_booking_percent_bps">
                                        Booking Share (bps, 1000=10%)
                                    </Label>
                                    <Input
                                        id="per_booking_percent_bps"
                                        type="number"
                                        min={0}
                                        max={10000}
                                        value={
                                            planForm.data
                                                .per_booking_percent_bps
                                        }
                                        onChange={(e) =>
                                            planForm.setData(
                                                'per_booking_percent_bps',
                                                Number(e.target.value),
                                            )
                                        }
                                    />
                                </div>
                                <div className="flex items-center gap-2 sm:col-span-2">
                                    <AppButton
                                        type="submit"
                                        disabled={planForm.processing}
                                    >
                                        {editingPlanId !== null
                                            ? 'Save Changes'
                                            : 'Create Plan'}
                                    </AppButton>
                                    {editingPlanId !== null && (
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
                            <CardTitle>
                                {editingAssignmentId !== null
                                    ? 'Edit Worker Assignment'
                                    : 'Assign Plan to Worker'}
                            </CardTitle>
                            <CardDescription>
                                Overlapping effective dates for the same worker
                                are rejected automatically.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    if (editingAssignmentId !== null) {
                                        assignForm.put(
                                            `/admin/compensation-plans/assignments/${editingAssignmentId}`,
                                            {
                                                preserveScroll: true,
                                                onSuccess: () =>
                                                    cancelEditingAssignment(),
                                            },
                                        );
                                        return;
                                    }
                                    assignForm.post(assign.url(), {
                                        preserveScroll: true,
                                    });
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
                                    value={assignForm.data.effective_from}
                                    onChange={(val) =>
                                        assignForm.setData(
                                            'effective_from',
                                            val,
                                        )
                                    }
                                    error={assignForm.errors.effective_from}
                                    required
                                />
                                <AppDatePicker
                                    id="effective_to"
                                    label="Effective To (Optional)"
                                    value={assignForm.data.effective_to}
                                    onChange={(val) =>
                                        assignForm.setData('effective_to', val)
                                    }
                                    error={assignForm.errors.effective_to}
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
                                        disabled={assignForm.processing}
                                    >
                                        {editingAssignmentId !== null
                                            ? 'Save Changes'
                                            : 'Assign Plan'}
                                    </AppButton>
                                    {editingAssignmentId !== null && (
                                        <AppButton
                                            type="button"
                                            variant="outline"
                                            onClick={cancelEditingAssignment}
                                        >
                                            Cancel
                                        </AppButton>
                                    )}
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Active Plans</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border text-xs text-muted-foreground uppercase">
                                <tr>
                                    <th className="py-2 pr-4">Code</th>
                                    <th className="py-2 pr-4">Name</th>
                                    <th className="py-2 pr-4">Model</th>
                                    <th className="py-2 pr-4">Hourly</th>
                                    <th className="py-2 pr-4">Per Shift</th>
                                    <th className="py-2 pr-4">Per Booking</th>
                                    <th className="py-2 pr-4">Assignments</th>
                                    <th className="py-2 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {plans.map((plan) => (
                                    <tr key={plan.id}>
                                        <td className="py-2.5 pr-4 font-mono text-xs">
                                            {plan.code}
                                        </td>
                                        <td className="py-2.5 pr-4 font-medium">
                                            {plan.name}
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            <Badge variant="outline">
                                                {plan.pay_model}
                                            </Badge>
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {formatMinor(
                                                plan.hourly_rate_minor,
                                                plan.currency,
                                            )}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {formatMinor(
                                                plan.per_shift_flat_minor,
                                                plan.currency,
                                            )}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {formatMinor(
                                                plan.per_booking_flat_minor,
                                                plan.currency,
                                            )}{' '}
                                            +{' '}
                                            {(
                                                plan.per_booking_percent_bps /
                                                100
                                            ).toFixed(2)}
                                            %
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {plan.assignments_count}
                                        </td>
                                        <td className="py-2.5 text-right">
                                            <AppButton
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() =>
                                                    startEditing(plan)
                                                }
                                            >
                                                Edit
                                            </AppButton>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Plan Assignments</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border text-xs text-muted-foreground uppercase">
                                <tr>
                                    <th className="py-2 pr-4">Worker</th>
                                    <th className="py-2 pr-4">Plan</th>
                                    <th className="py-2 pr-4">Model</th>
                                    <th className="py-2 pr-4">
                                        Effective Window
                                    </th>
                                    <th className="py-2 pr-4">Notes</th>
                                    <th className="py-2 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {assignments.map((row) => (
                                    <tr key={row.id}>
                                        <td className="py-2.5 pr-4 font-medium">
                                            {row.worker_name} (
                                            {row.worker_code ?? '—'})
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            {row.plan_name} ({row.plan_code})
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            <Badge variant="outline">
                                                {row.pay_model}
                                            </Badge>
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {row.effective_from} →{' '}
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
                                                    startEditingAssignment(row)
                                                }
                                            >
                                                Edit
                                            </AppButton>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
