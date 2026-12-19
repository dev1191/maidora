import { Head, Link, router, useForm } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes/admin';
import {
    download as downloadDocument,
    review as reviewDocument,
} from '@/routes/admin/worker-documents';
import { approval, index, show } from '@/routes/admin/workers';
import { review as reviewService } from '@/routes/admin/workers/services';

type WorkerDetail = {
    id: number;
    worker_code: string;
    display_name: string;
    approval_status: string;
    availability_status: string;
    rating_average: string;
    rating_count: number;
    approved_at: string | null;
    home_zone: { id: number; name: string; code: string } | null;
    user: {
        id: number | null;
        phone: string | null;
        email: string | null;
        status: string | null;
    };
    documents: Array<{
        id: number;
        type_name: string | null;
        is_required: boolean;
        original_filename: string | null;
        document_number: string | null;
        issued_at: string | null;
        expires_at: string | null;
        status: string;
        rejection_reason: string | null;
        reviewed_by: string | null;
        reviewed_at: string | null;
        created_at: string | null;
    }>;
    services?: Array<{
        id: number;
        service_id: number;
        service_name: string | null;
        eligibility_status: string;
        approved_at: string | null;
    }>;
};

export default function WorkerShow({
    worker,
    report,
}: {
    worker: WorkerDetail;
    report: {
        period: 'daily' | 'weekly' | 'monthly';
        hours_worked: number;
        shifts_count: number;
        earnings_inr: number;
        rating_average: number;
        rating_count: number;
    };
}) {
    const approvalForm = useForm({
        approval_status: 'approved',
        reason: '',
    });

    function submitApproval(targetStatus: string) {
        router.patch(
            approval.url(worker.id),
            {
                approval_status: targetStatus,
                reason: approvalForm.data.reason,
            },
            { preserveScroll: true },
        );
    }

    return (
        <>
            <Head title={`Worker ${worker.display_name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {worker.display_name} ({worker.worker_code})
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {worker.user.phone ?? 'No phone'} · Zone:{' '}
                            {worker.home_zone?.name ?? 'Unassigned'}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <StatusBadge status={worker.approval_status} />
                        <StatusBadge status={worker.availability_status} />
                        <Button variant="outline" size="sm" asChild>
                            <Link href={`/admin/workers/${worker.id}/edit`}>
                                Edit Worker
                            </Link>
                        </Button>
                    </div>
                </div>

                <Card>
                    <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
                        <div>
                            <CardTitle>Worker Report</CardTitle>
                            <CardDescription>
                                Hours worked, shifts, earnings, and rating
                                summary.
                            </CardDescription>
                        </div>
                        <div className="flex items-center gap-1">
                            {(['daily', 'weekly', 'monthly'] as const).map(
                                (p) => (
                                    <Button
                                        key={p}
                                        size="sm"
                                        variant={
                                            report.period === p
                                                ? 'default'
                                                : 'outline'
                                        }
                                        onClick={() =>
                                            router.get(
                                                `/admin/workers/${worker.id}`,
                                                { period: p },
                                                {
                                                    preserveState: true,
                                                    preserveScroll: true,
                                                    replace: true,
                                                },
                                            )
                                        }
                                    >
                                        {p === 'daily'
                                            ? 'Today'
                                            : p === 'weekly'
                                              ? 'Weekly'
                                              : 'Monthly'}
                                    </Button>
                                ),
                            )}
                        </div>
                    </CardHeader>
                    <CardContent className="grid gap-4 sm:grid-cols-4">
                        <div className="rounded-lg border p-3">
                            <p className="text-xs text-muted-foreground">
                                Hours worked
                            </p>
                            <p className="text-2xl font-bold">
                                {report.hours_worked}h
                            </p>
                        </div>
                        <div className="rounded-lg border p-3">
                            <p className="text-xs text-muted-foreground">
                                Shifts
                            </p>
                            <p className="text-2xl font-bold">
                                {report.shifts_count}
                            </p>
                        </div>
                        <div className="rounded-lg border p-3">
                            <p className="text-xs text-muted-foreground">
                                Earnings
                            </p>
                            <p className="text-2xl font-bold">
                                ₹{report.earnings_inr.toFixed(2)}
                            </p>
                        </div>
                        <div className="rounded-lg border p-3">
                            <p className="text-xs text-muted-foreground">
                                Rating
                            </p>
                            <p className="text-2xl font-bold">
                                {report.rating_average.toFixed(1)} (
                                {report.rating_count})
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Verification & Approval Decision</CardTitle>
                        <CardDescription>
                            All active required KYC documents must be approved
                            before approving the worker.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="approval-reason">
                                Reason (required for rejection or suspension)
                            </Label>
                            <Input
                                id="approval-reason"
                                value={approvalForm.data.reason}
                                onChange={(e) =>
                                    approvalForm.setData(
                                        'reason',
                                        e.target.value,
                                    )
                                }
                                placeholder="Enter verification or suspension note..."
                            />
                            <InputError
                                message={
                                    approvalForm.errors.approval_status ||
                                    approvalForm.errors.reason
                                }
                            />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button
                                type="button"
                                onClick={() => submitApproval('approved')}
                            >
                                Approve Worker
                            </Button>
                            <Button
                                type="button"
                                variant="destructive"
                                onClick={() => submitApproval('rejected')}
                            >
                                Reject
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => submitApproval('suspended')}
                            >
                                Suspend
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between gap-4">
                        <CardTitle>Submitted KYC Documents</CardTitle>
                        {worker.documents.some(
                            (d) => d.status !== 'approved',
                        ) && (
                            <AppButton
                                type="button"
                                size="sm"
                                onClick={() =>
                                    router.post(
                                        `/admin/workers/${worker.id}/documents/approve-all`,
                                        {},
                                        { preserveScroll: true },
                                    )
                                }
                            >
                                Approve All
                            </AppButton>
                        )}
                    </CardHeader>
                    <CardContent className="divide-y">
                        {worker.documents.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                No documents submitted yet.
                            </p>
                        ) : (
                            worker.documents.map((doc) => (
                                <div
                                    key={doc.id}
                                    className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm first:pt-0 last:pb-0"
                                >
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold">
                                                {doc.type_name}
                                            </span>
                                            <StatusBadge status={doc.status} />
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            File: {doc.original_filename}
                                            {doc.expires_at
                                                ? ` · Expires: ${doc.expires_at}`
                                                : ''}
                                        </p>
                                        {doc.rejection_reason && (
                                            <p className="text-xs text-destructive">
                                                Reason: {doc.rejection_reason}
                                            </p>
                                        )}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <a
                                                href={downloadDocument.url(
                                                    doc.id,
                                                )}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                View Private File
                                            </a>
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            onClick={() =>
                                                router.patch(
                                                    reviewDocument.url(doc.id),
                                                    { status: 'approved' },
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            Approve
                                        </Button>
                                    </div>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between gap-4">
                        <CardTitle>Service Eligibility</CardTitle>
                        {(worker.services ?? []).some(
                            (s) => s.eligibility_status !== 'approved',
                        ) && (
                            <AppButton
                                type="button"
                                size="sm"
                                onClick={() =>
                                    router.post(
                                        `/admin/workers/${worker.id}/services/approve-all`,
                                        {},
                                        { preserveScroll: true },
                                    )
                                }
                            >
                                Approve All
                            </AppButton>
                        )}
                    </CardHeader>
                    <CardContent className="divide-y">
                        {(worker.services ?? []).length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                No service preferences requested yet.
                            </p>
                        ) : (
                            (worker.services ?? []).map((srv) => (
                                <div
                                    key={srv.id}
                                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium">
                                            {srv.service_name}
                                        </span>
                                        <StatusBadge
                                            status={srv.eligibility_status}
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            type="button"
                                            size="sm"
                                            onClick={() =>
                                                router.patch(
                                                    reviewService.url({
                                                        worker: worker.id,
                                                        workerService: srv.id,
                                                    }),
                                                    {
                                                        eligibility_status:
                                                            'approved',
                                                    },
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            Approve
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="destructive"
                                            onClick={() =>
                                                router.patch(
                                                    reviewService.url({
                                                        worker: worker.id,
                                                        workerService: srv.id,
                                                    }),
                                                    {
                                                        eligibility_status:
                                                            'rejected',
                                                    },
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            Reject
                                        </Button>
                                    </div>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Working Hours &amp; Lunch</CardTitle>
                        <CardDescription>
                            Configure the partner&apos;s daily 1-hour lunch
                            window.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                router.post(
                                    `/admin/workers/${worker.id}/schedule`,
                                    {
                                        lunch_start:
                                            (
                                                document.getElementById(
                                                    'lunch_start',
                                                ) as HTMLInputElement | null
                                            )?.value ?? '13:00',
                                        lunch_end:
                                            (
                                                document.getElementById(
                                                    'lunch_end',
                                                ) as HTMLInputElement | null
                                            )?.value ?? '14:00',
                                    },
                                    { preserveScroll: true },
                                );
                            }}
                            className="grid gap-4 sm:grid-cols-3 sm:items-end"
                        >
                            <AppInput
                                id="lunch_start"
                                label="Lunch Start (HH:MM)"
                                defaultValue={
                                    (worker as { lunch_start?: string })
                                        .lunch_start ?? '13:00'
                                }
                            />
                            <AppInput
                                id="lunch_end"
                                label="Lunch End (HH:MM)"
                                defaultValue={
                                    (worker as { lunch_end?: string })
                                        .lunch_end ?? '14:00'
                                }
                            />
                            <AppButton type="submit" size="sm">
                                Save Schedule
                            </AppButton>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

WorkerShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Workers', href: index() },
        { title: 'Worker Details', href: show(1) },
    ],
};
