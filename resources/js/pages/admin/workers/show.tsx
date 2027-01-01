import { Head, Link, router, useForm } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppAvatar } from '@/components/app-avatar';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { dashboard } from '@/routes/admin';
import {
    download as downloadDocument,
    review as reviewDocument,
} from '@/routes/admin/worker-documents';
import { approval, index, show } from '@/routes/admin/workers';
import { review as reviewService } from '@/routes/admin/workers/services';
import '../../../../css/admin-worker-show.css';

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
        avatar: string | null;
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

    const services = worker.services ?? [];
    const requiredDocuments = worker.documents.filter(
        (document) => document.is_required,
    );
    const approvedRequiredDocuments = requiredDocuments.filter(
        (document) => document.status === 'approved',
    );
    const pendingRequiredDocuments =
        requiredDocuments.length - approvedRequiredDocuments.length;
    const approvedServices = services.filter(
        (service) => service.eligibility_status === 'approved',
    );
    const canApproveWorker =
        worker.documents.length > 0 && pendingRequiredDocuments === 0;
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

            <div className="worker-case">
                <header className="case-header">
                    <div className="case-identity">
                        <AppAvatar
                            src={worker.user.avatar}
                            name={worker.display_name}
                            size="xl"
                            className="case-avatar"
                        />
                        <div>
                            <h1 className="case-title">
                                {worker.display_name} ({worker.worker_code})
                            </h1>
                            <p className="case-meta">
                                <span>{worker.user.phone ?? 'No phone'}</span>
                                <span aria-hidden="true">·</span>
                                <span>
                                    Zone:{' '}
                                    {worker.home_zone?.name ?? 'Unassigned'}
                                </span>
                                {worker.user.email && (
                                    <>
                                        <span aria-hidden="true">·</span>
                                        <span>{worker.user.email}</span>
                                    </>
                                )}
                            </p>
                            <div className="case-header-actions case-statuses">
                                <StatusBadge status={worker.approval_status} />
                                <StatusBadge
                                    status={worker.availability_status}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="case-header-actions">
                        <AppButton asChild variant="outline" size="sm">
                            <Link href={`/admin/workers/${worker.id}/edit`}>
                                Edit Worker
                            </Link>
                        </AppButton>
                    </div>
                </header>

                <dl className="case-ledger" aria-label="Readiness summary">
                    <div className="case-ledger-item">
                        <dt className="case-ledger-label">Required KYC</dt>
                        <dd className="case-ledger-value">
                            {approvedRequiredDocuments.length} /{' '}
                            {requiredDocuments.length}
                            <span className="case-ledger-unit">
                                {pendingRequiredDocuments === 0
                                    ? 'approved'
                                    : `${pendingRequiredDocuments} pending`}
                            </span>
                        </dd>
                    </div>
                    <div className="case-ledger-item">
                        <dt className="case-ledger-label">
                            Service eligibility
                        </dt>
                        <dd className="case-ledger-value">
                            {approvedServices.length} / {services.length}
                            <span className="case-ledger-unit">approved</span>
                        </dd>
                    </div>
                    <div className="case-ledger-item">
                        <dt className="case-ledger-label">Approval decision</dt>
                        <dd className="case-ledger-value">
                            <span className="case-capitalize">
                                {worker.approval_status.replace(/_/g, ' ')}
                            </span>
                            <span className="case-ledger-unit">
                                {canApproveWorker
                                    ? 'KYC complete'
                                    : 'KYC outstanding'}
                            </span>
                        </dd>
                    </div>
                </dl>

                <div className="case-grid">
                    <aside className="case-rail" aria-label="Decision rail">
                        <section
                            className="case-card case-card--decision case-decision"
                            aria-labelledby="decision-title"
                        >
                            <div className="case-card-head">
                                <div className="case-card-heading">
                                    <h2
                                        className="case-card-title"
                                        id="decision-title"
                                    >
                                        Verification &amp; Approval Decision
                                    </h2>
                                    <p className="case-card-desc">
                                        All active required KYC documents must
                                        be approved before approving the worker.
                                    </p>
                                </div>
                            </div>

                            <div className="case-decision-body">
                                <div className="case-field-group">
                                    <AppInput
                                        id="approval-reason"
                                        label="Reason (required for rejection or suspension)"
                                        value={approvalForm.data.reason}
                                        onChange={(e) =>
                                            approvalForm.setData(
                                                'reason',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Enter verification or suspension note..."
                                        error={
                                            approvalForm.errors
                                                .approval_status ||
                                            approvalForm.errors.reason
                                        }
                                    />
                                </div>

                                <div className="case-actions">
                                    <AppButton
                                        type="button"
                                        disabled={!canApproveWorker}
                                        onClick={() =>
                                            submitApproval('approved')
                                        }
                                    >
                                        Approve Worker
                                    </AppButton>
                                    <AppButton
                                        type="button"
                                        variant="destructive"
                                        onClick={() =>
                                            submitApproval('rejected')
                                        }
                                    >
                                        Reject
                                    </AppButton>
                                    <AppButton
                                        type="button"
                                        variant="outline"
                                        onClick={() =>
                                            submitApproval('suspended')
                                        }
                                    >
                                        Suspend
                                    </AppButton>
                                </div>
                                {!canApproveWorker && (
                                    <p className="case-note">
                                        Approval requires every active required
                                        KYC document to be approved.
                                    </p>
                                )}
                            </div>
                        </section>

                        <section
                            className="case-card case-hours"
                            aria-labelledby="hours-title"
                        >
                            <div className="case-card-head">
                                <div className="case-card-heading">
                                    <h2
                                        className="case-card-title"
                                        id="hours-title"
                                    >
                                        Working Hours &amp; Lunch
                                    </h2>
                                    <p className="case-card-desc">
                                        Configure the partner&apos;s daily
                                        1-hour lunch window.
                                    </p>
                                </div>
                            </div>

                            <form
                                className="case-schedule-form"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    const days = [
                                        'mon',
                                        'tue',
                                        'wed',
                                        'thu',
                                        'fri',
                                        'sat',
                                        'sun',
                                    ];
                                    const workingHours: Record<
                                        string,
                                        { start: string; end: string }
                                    > = {};
                                    for (const day of days) {
                                        workingHours[day] = {
                                            start:
                                                (
                                                    document.getElementById(
                                                        `wh_${day}_start`,
                                                    ) as HTMLInputElement | null
                                                )?.value ?? '08:00',
                                            end:
                                                (
                                                    document.getElementById(
                                                        `wh_${day}_end`,
                                                    ) as HTMLInputElement | null
                                                )?.value ?? '20:00',
                                        };
                                    }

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
                                            instant_enabled:
                                                (
                                                    document.getElementById(
                                                        'instant_enabled',
                                                    ) as HTMLInputElement | null
                                                )?.checked ?? false,
                                            working_hours: workingHours,
                                        },
                                        { preserveScroll: true },
                                    );
                                }}
                            >
                                <div className="case-schedule-fields">
                                    <AppInput
                                        id="lunch_start"
                                        label="Lunch Start (HH:MM)"
                                        defaultValue={
                                            (
                                                worker as {
                                                    lunch_start?: string;
                                                }
                                            ).lunch_start ?? '13:00'
                                        }
                                    />
                                    <AppInput
                                        id="lunch_end"
                                        label="Lunch End (HH:MM)"
                                        defaultValue={
                                            (
                                                worker as {
                                                    lunch_end?: string;
                                                }
                                            ).lunch_end ?? '14:00'
                                        }
                                    />
                                </div>

                                <label
                                    htmlFor="instant_enabled"
                                    className="mt-3 flex cursor-pointer items-center gap-2 text-xs text-foreground"
                                >
                                    <input
                                        id="instant_enabled"
                                        type="checkbox"
                                        className="size-4 rounded border-border"
                                        defaultChecked={Boolean(
                                            (
                                                worker as {
                                                    instant_enabled?: boolean;
                                                }
                                            ).instant_enabled,
                                        )}
                                    />
                                    Enable instant bookings
                                </label>

                                <div className="mt-3 space-y-1.5 border-t border-border pt-3">
                                    <span className="text-xs text-muted-foreground">
                                        Working hours (HH:MM)
                                    </span>
                                    <div className="space-y-1.5">
                                        {(
                                            [
                                                'mon',
                                                'tue',
                                                'wed',
                                                'thu',
                                                'fri',
                                                'sat',
                                                'sun',
                                            ] as const
                                        ).map((day) => {
                                            const existing = (
                                                worker as {
                                                    working_hours?: Record<
                                                        string,
                                                        {
                                                            start?: string;
                                                            end?: string;
                                                        }
                                                    > | null;
                                                }
                                            ).working_hours?.[day];

                                            return (
                                                <div
                                                    key={day}
                                                    className="grid grid-cols-[2.5rem_1fr_1fr] items-center gap-2"
                                                >
                                                    <span className="text-[11px] font-medium text-muted-foreground uppercase">
                                                        {day}
                                                    </span>
                                                    <input
                                                        id={`wh_${day}_start`}
                                                        type="time"
                                                        className="h-8 rounded-md border border-input bg-background px-2 font-mono text-[11px] tabular-nums"
                                                        defaultValue={
                                                            existing?.start ??
                                                            '08:00'
                                                        }
                                                    />
                                                    <input
                                                        id={`wh_${day}_end`}
                                                        type="time"
                                                        className="h-8 rounded-md border border-input bg-background px-2 font-mono text-[11px] tabular-nums"
                                                        defaultValue={
                                                            existing?.end ??
                                                            '20:00'
                                                        }
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <AppButton
                                    type="submit"
                                    variant="outline"
                                    className="case-schedule-submit mt-4"
                                >
                                    Save Schedule
                                </AppButton>
                            </form>
                        </section>
                    </aside>

                    <div className="case-main">
                        <section
                            className="case-card case-report"
                            aria-labelledby="report-title"
                        >
                            <div className="case-card-head">
                                <div className="case-card-heading">
                                    <h2
                                        className="case-card-title"
                                        id="report-title"
                                    >
                                        Worker Report
                                    </h2>
                                    <p className="case-card-desc">
                                        Hours worked, shifts, earnings, and
                                        rating summary.
                                    </p>
                                </div>
                                <div
                                    className="case-segment"
                                    role="group"
                                    aria-label="Report period"
                                >
                                    {(
                                        ['daily', 'weekly', 'monthly'] as const
                                    ).map((p) => (
                                        <button
                                            key={p}
                                            type="button"
                                            className="case-segment-btn"
                                            aria-pressed={report.period === p}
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
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <dl className="case-figures">
                                <div className="case-figure">
                                    <dt className="case-figure-label">
                                        Hours worked
                                    </dt>
                                    <dd className="case-figure-value">
                                        {report.hours_worked}h
                                    </dd>
                                </div>
                                <div className="case-figure">
                                    <dt className="case-figure-label">
                                        Shifts
                                    </dt>
                                    <dd className="case-figure-value">
                                        {report.shifts_count}
                                    </dd>
                                </div>
                                <div className="case-figure">
                                    <dt className="case-figure-label">
                                        Earnings
                                    </dt>
                                    <dd className="case-figure-value">
                                        ₹{report.earnings_inr.toFixed(2)}
                                    </dd>
                                </div>
                                <div className="case-figure">
                                    <dt className="case-figure-label">
                                        Rating
                                    </dt>
                                    <dd className="case-figure-value">
                                        {report.rating_average.toFixed(1)} (
                                        {report.rating_count})
                                    </dd>
                                </div>
                            </dl>
                        </section>

                        <section
                            className="case-card case-documents"
                            aria-labelledby="documents-title"
                        >
                            <div className="case-card-head">
                                <div className="case-card-heading">
                                    <h2
                                        className="case-card-title"
                                        id="documents-title"
                                    >
                                        Submitted KYC Documents
                                    </h2>
                                </div>
                                {worker.documents.some(
                                    (document) =>
                                        document.status !== 'approved',
                                ) && (
                                    <AppButton
                                        type="button"
                                        variant="outline"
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
                            </div>

                            {worker.documents.length === 0 ? (
                                <p className="case-empty">
                                    No documents submitted yet.
                                </p>
                            ) : (
                                <div className="case-list">
                                    {worker.documents.map((doc) => (
                                        <div key={doc.id} className="case-row">
                                            <div className="case-row-body">
                                                <div className="case-row-title">
                                                    <span>{doc.type_name}</span>
                                                    <StatusBadge
                                                        status={doc.status}
                                                    />
                                                </div>
                                                <p className="case-row-meta">
                                                    <span>
                                                        File:{' '}
                                                        {doc.original_filename}
                                                    </span>
                                                    {doc.expires_at && (
                                                        <span>
                                                            Expires:{' '}
                                                            {doc.expires_at}
                                                        </span>
                                                    )}
                                                </p>
                                                {doc.rejection_reason && (
                                                    <p className="case-row-reason">
                                                        Reason:{' '}
                                                        {doc.rejection_reason}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="case-row-actions">
                                                <AppButton
                                                    asChild
                                                    variant="outline"
                                                    size="sm"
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
                                                </AppButton>
                                                <AppButton
                                                    type="button"
                                                    size="sm"
                                                    onClick={() =>
                                                        router.patch(
                                                            reviewDocument.url(
                                                                doc.id,
                                                            ),
                                                            {
                                                                status: 'approved',
                                                            },
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                >
                                                    Approve
                                                </AppButton>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>

                        <section
                            className="case-card case-services"
                            aria-labelledby="services-title"
                        >
                            <div className="case-card-head">
                                <div className="case-card-heading">
                                    <h2
                                        className="case-card-title"
                                        id="services-title"
                                    >
                                        Service Eligibility
                                    </h2>
                                </div>
                                {services.some(
                                    (service) =>
                                        service.eligibility_status !==
                                        'approved',
                                ) && (
                                    <AppButton
                                        type="button"
                                        variant="outline"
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
                            </div>

                            {services.length === 0 ? (
                                <p className="case-empty">
                                    No service preferences requested yet.
                                </p>
                            ) : (
                                <div className="case-list">
                                    {services.map((srv) => (
                                        <div key={srv.id} className="case-row">
                                            <div className="case-row-body">
                                                <div className="case-row-title">
                                                    <span>
                                                        {srv.service_name}
                                                    </span>
                                                    <StatusBadge
                                                        status={
                                                            srv.eligibility_status
                                                        }
                                                    />
                                                </div>
                                            </div>
                                            <div className="case-row-actions">
                                                <AppButton
                                                    type="button"
                                                    size="sm"
                                                    onClick={() =>
                                                        router.patch(
                                                            reviewService.url({
                                                                worker: worker.id,
                                                                workerService:
                                                                    srv.id,
                                                            }),
                                                            {
                                                                eligibility_status:
                                                                    'approved',
                                                            },
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                >
                                                    Approve
                                                </AppButton>
                                                <AppButton
                                                    type="button"
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() =>
                                                        router.patch(
                                                            reviewService.url({
                                                                worker: worker.id,
                                                                workerService:
                                                                    srv.id,
                                                            }),
                                                            {
                                                                eligibility_status:
                                                                    'rejected',
                                                            },
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                >
                                                    Reject
                                                </AppButton>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>
                </div>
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
