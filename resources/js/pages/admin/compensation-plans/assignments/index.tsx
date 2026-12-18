import { Head, router, useForm } from '@inertiajs/react';
import { type ColumnDef } from '@tanstack/react-table';
import { Edit } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppDatePicker } from '@/components/app-date-picker';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { assign } from '@/routes/admin/compensation-plans';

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

type PaginatedAssignments = {
    data: AssignmentRow[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: { url: string | null; label: string; active: boolean }[];
};

export default function AdminCompensationPlanAssignments({
    assignments,
    workers: initialWorkers,
    plans,
    filters,
}: {
    assignments: PaginatedAssignments;
    workers: WorkerOption[];
    plans: PlanOption[];
    filters?: { search?: string };
}) {
    const [editingAssignmentId, setEditingAssignmentId] = useState<
        number | null
    >(null);
    const [workerOptions, setWorkerOptions] =
        useState<WorkerOption[]>(initialWorkers);
    const [workerSearch, setWorkerSearch] = useState('');

    useEffect(() => {
        const trimmed = workerSearch.trim();
        if (trimmed === '') {
            setWorkerOptions(initialWorkers);
            return;
        }

        const controller = new AbortController();
        const timer = setTimeout(async () => {
            try {
                const res = await fetch(
                    `/admin/compensation-plans/workers?search=${encodeURIComponent(trimmed)}`,
                    { signal: controller.signal },
                );
                if (res.ok) {
                    const data = (await res.json()) as {
                        workers: WorkerOption[];
                    };
                    setWorkerOptions(data.workers);
                }
            } catch {
                // Ignore aborted requests
            }
        }, 250);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [workerSearch, initialWorkers]);

    const assignForm = useForm({
        worker_profile_id: initialWorkers[0]?.id
            ? String(initialWorkers[0].id)
            : '',
        compensation_plan_id: plans[0]?.id ? String(plans[0].id) : '',
        effective_from: new Date().toISOString().slice(0, 10),
        effective_to: '',
        notes: '',
    });

    const startEditingAssignment = (row: AssignmentRow) => {
        setEditingAssignmentId(row.id);
        setWorkerOptions((prev) => {
            if (prev.some((w) => w.id === row.worker_profile_id)) {
                return prev;
            }
            return [
                {
                    id: row.worker_profile_id,
                    display_name: row.worker_name,
                    worker_code: row.worker_code ?? '',
                },
                ...prev,
            ];
        });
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

    const columns: ColumnDef<AssignmentRow>[] = [
        {
            accessorKey: 'worker_name',
            header: 'Worker',
            cell: ({ row }) => (
                <span className="font-medium">
                    {row.original.worker_name} ({row.original.worker_code ?? '—'}
                    )
                </span>
            ),
        },
        {
            accessorKey: 'plan_name',
            header: 'Plan',
            cell: ({ row }) => (
                <span>
                    {row.original.plan_name} ({row.original.plan_code ?? '—'})
                </span>
            ),
        },
        {
            accessorKey: 'pay_model',
            header: 'Model',
            cell: ({ row }) => (
                <Badge variant="outline">{row.original.pay_model}</Badge>
            ),
        },
        {
            id: 'effective_window',
            header: 'Effective Window',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.effective_from} →{' '}
                    {row.original.effective_to ?? 'Ongoing'}
                </span>
            ),
        },
        {
            accessorKey: 'notes',
            header: 'Notes',
            cell: ({ row }) => (
                <span className="text-muted-foreground">
                    {row.original.notes ?? '—'}
                </span>
            ),
        },
        {
            id: 'actions',
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => (
                <div className="text-right">
                    <AppButton
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => startEditingAssignment(row.original)}
                    >
                        <Edit className="mr-1.5 size-3.5" />
                        Edit
                    </AppButton>
                </div>
            ),
        },
    ];

    return (
        <>
            <Head title="Worker Assignments" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Worker Compensation Assignments
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Assign compensation plans to workers with
                            non-overlapping effective dates.
                        </p>
                    </div>
                    <Badge variant="secondary">
                        {assignments.total} assignments
                    </Badge>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>
                            {editingAssignmentId !== null
                                ? 'Edit Worker Assignment'
                                : 'Assign Plan to Worker'}
                        </CardTitle>
                        <CardDescription>
                            Overlapping effective dates for the same worker are
                            rejected automatically.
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
                            <AppInput
                                id="worker_search"
                                label="Find Worker"
                                placeholder="Search by name or code..."
                                value={workerSearch}
                                onChange={(e) =>
                                    setWorkerSearch(e.target.value)
                                }
                            />
                            <AppSelect
                                id="worker_profile_id"
                                label="Worker"
                                placeholder="Select worker"
                                value={assignForm.data.worker_profile_id}
                                onValueChange={(value) =>
                                    assignForm.setData(
                                        'worker_profile_id',
                                        value,
                                    )
                                }
                                options={workerOptions.map((worker) => ({
                                    value: String(worker.id),
                                    label: `${worker.display_name} (${worker.worker_code})`,
                                }))}
                                error={assignForm.errors.worker_profile_id}
                            />
                            <AppSelect
                                id="compensation_plan_id"
                                label="Compensation Plan"
                                placeholder="Select plan"
                                value={assignForm.data.compensation_plan_id}
                                onValueChange={(value) =>
                                    assignForm.setData(
                                        'compensation_plan_id',
                                        value,
                                    )
                                }
                                options={plans.map((plan) => ({
                                    value: String(plan.id),
                                    label: `${plan.name} (${plan.code})`,
                                }))}
                                error={assignForm.errors.compensation_plan_id}
                            />
                            <AppInput
                                id="notes"
                                label="Notes"
                                value={assignForm.data.notes}
                                onChange={(e) =>
                                    assignForm.setData('notes', e.target.value)
                                }
                                placeholder="Optional assignment note"
                                error={assignForm.errors.notes}
                            />
                            <AppDatePicker
                                label="Effective From"
                                value={assignForm.data.effective_from}
                                onChange={(value) =>
                                    assignForm.setData('effective_from', value)
                                }
                                error={assignForm.errors.effective_from}
                            />
                            <AppDatePicker
                                label="Effective To (Optional)"
                                value={assignForm.data.effective_to}
                                onChange={(value) =>
                                    assignForm.setData('effective_to', value)
                                }
                                error={assignForm.errors.effective_to}
                                clearable
                            />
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

                <Card>
                    <CardHeader>
                        <CardTitle>Worker Assignments</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={assignments.data}
                            pagination={assignments}
                            searchValue={filters?.search ?? ''}
                            searchPlaceholder="Search worker or plan..."
                            onSearchChange={(value) =>
                                router.get(
                                    '/admin/compensation-plans/assignments',
                                    value ? { search: value } : {},
                                    {
                                        preserveState: true,
                                        preserveScroll: true,
                                        replace: true,
                                    },
                                )
                            }
                            onPageChange={(url) =>
                                router.visit(url, {
                                    preserveState: true,
                                    preserveScroll: true,
                                })
                            }
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
