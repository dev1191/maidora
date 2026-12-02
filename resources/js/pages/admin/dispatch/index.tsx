import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes/admin';
import { show as bookingShow } from '@/routes/admin/bookings';
import { assign, candidates, index, start } from '@/routes/admin/dispatch';

type DispatchBooking = {
    id: number;
    booking_number: string;
    booking_type: string;
    status: string;
    zone_id: number;
    zone_name: string | null;
    customer_name: string;
    customer_phone: string | null;
    scheduled_start_at: string;
    duration_minutes: number;
    total_amount: number;
    currency: string;
    items_summary: string;
    assigned_worker: {
        id: number;
        worker_code: string;
        display_name: string;
        rating_average: number;
    } | null;
    assignment_status: string | null;
    offer_round: number | null;
    offer_expires_at: string | null;
};

type OnlineWorker = {
    id: number;
    worker_code: string;
    display_name: string;
    availability_status: string;
    rating_average: number;
    home_zone_name: string | null;
    current_latitude: number | null;
    current_longitude: number | null;
    location_updated_at: string | null;
};

type RankedCandidate = {
    id: number;
    worker_code: string;
    display_name: string;
    availability_status: string;
    rating_average: number;
    distance_meters: number;
    score: number;
};

type Props = {
    activeBookings: DispatchBooking[];
    onlineWorkers: OnlineWorker[];
    zones: Array<{ id: number; name: string }>;
    filters: { zone_id: string; status: string };
    stats: {
        searching: number;
        failed: number;
        in_flight: number;
        online_workers: number;
    };
};

export default function AdminDispatchIndex({
    activeBookings,
    onlineWorkers,
    zones,
    filters,
    stats,
}: Props) {
    const [selectedBooking, setSelectedBooking] =
        useState<DispatchBooking | null>(null);
    const [candidateList, setCandidateList] = useState<RankedCandidate[]>([]);
    const [loadingCandidates, setLoadingCandidates] = useState(false);

    const assignForm = useForm({
        worker_id: '',
        override_reason: '',
    });

    function applyFilter(next: { zone_id?: string; status?: string }) {
        router.get(
            index.url({
                query: {
                    zone_id: next.zone_id ?? filters.zone_id,
                    status: next.status ?? filters.status,
                },
            }),
            {},
            { preserveState: true, replace: true },
        );
    }

    async function openAssignPanel(booking: DispatchBooking) {
        setSelectedBooking(booking);
        assignForm.setData({
            worker_id: booking.assigned_worker
                ? String(booking.assigned_worker.id)
                : '',
            override_reason: '',
        });
        setLoadingCandidates(true);
        try {
            const response = await fetch(
                candidates.url({ query: { booking_id: booking.id } }),
                {
                    headers: { Accept: 'application/json' },
                },
            );
            if (response.ok) {
                const payload = (await response.json()) as {
                    candidates?: RankedCandidate[];
                };
                setCandidateList(payload.candidates ?? []);
            } else {
                setCandidateList([]);
            }
        } catch {
            setCandidateList([]);
        } finally {
            setLoadingCandidates(false);
        }
    }

    function submitManualAssign(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!selectedBooking) {
            return;
        }
        assignForm.post(assign.url(selectedBooking.id), {
            preserveScroll: true,
            onSuccess: () => {
                setSelectedBooking(null);
                assignForm.reset();
            },
        });
    }

    function triggerStartDispatch(bookingId: number) {
        router.post(start.url(bookingId), {}, { preserveScroll: true });
    }

    return (
        <>
            <Head title="Live Dispatch" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Live Operations Dispatch
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Monitor active dispatch rounds, inspect ranked
                            candidates, and manually assign workers.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <select
                            className="h-9 rounded-md border bg-background px-3 text-sm"
                            value={filters.zone_id}
                            onChange={(e) =>
                                applyFilter({ zone_id: e.target.value })
                            }
                        >
                            <option value="">All Zones</option>
                            {zones.map((zone) => (
                                <option key={zone.id} value={zone.id}>
                                    {zone.name}
                                </option>
                            ))}
                        </select>

                        <select
                            className="h-9 rounded-md border bg-background px-3 text-sm"
                            value={filters.status}
                            onChange={(e) =>
                                applyFilter({ status: e.target.value })
                            }
                        >
                            <option value="">All Active Statuses</option>
                            <option value="pending">Pending</option>
                            <option value="searching">Searching</option>
                            <option value="assigned">Assigned</option>
                            <option value="accepted">Accepted</option>
                            <option value="arriving">Arriving</option>
                            <option value="arrived">Arrived</option>
                            <option value="in_progress">In Progress</option>
                            <option value="failed">Failed</option>
                        </select>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Searching
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.searching}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Failed / Needs Override
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-destructive">
                                {stats.failed}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                In-Flight Jobs
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.in_flight}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Online Workers
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats.online_workers}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-base">
                                Active Dispatch Queue ({activeBookings.length})
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {activeBookings.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    No active or pending bookings match the
                                    selected filters.
                                </p>
                            ) : (
                                activeBookings.map((booking) => (
                                    <div
                                        key={booking.id}
                                        className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div className="space-y-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <Link
                                                    href={bookingShow(
                                                        booking.id,
                                                    )}
                                                    className="font-semibold hover:underline"
                                                >
                                                    {booking.booking_number}
                                                </Link>
                                                <StatusBadge
                                                    status={booking.status}
                                                />
                                                <Badge variant="outline">
                                                    {booking.booking_type}
                                                </Badge>
                                                {booking.zone_name && (
                                                    <span className="text-xs text-muted-foreground">
                                                        {booking.zone_name}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                {booking.customer_name} •{' '}
                                                {booking.items_summary ||
                                                    'Service'}{' '}
                                                ({booking.duration_minutes}m)
                                            </p>
                                            {booking.assigned_worker && (
                                                <p className="text-xs text-muted-foreground">
                                                    Worker:{' '}
                                                    {
                                                        booking.assigned_worker
                                                            .display_name
                                                    }{' '}
                                                    (
                                                    {
                                                        booking.assigned_worker
                                                            .worker_code
                                                    }
                                                    ) —{' '}
                                                    {booking.assignment_status}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2">
                                            {['pending', 'searching'].includes(
                                                booking.status,
                                            ) && (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() =>
                                                        triggerStartDispatch(
                                                            booking.id,
                                                        )
                                                    }
                                                >
                                                    Run Auto-Dispatch
                                                </Button>
                                            )}
                                            {[
                                                'pending',
                                                'searching',
                                                'assigned',
                                            ].includes(booking.status) && (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    onClick={() =>
                                                        openAssignPanel(booking)
                                                    }
                                                >
                                                    Assign Worker
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        {selectedBooking && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">
                                        Manual Assign:{' '}
                                        {selectedBooking.booking_number}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <form
                                        onSubmit={submitManualAssign}
                                        className="space-y-4"
                                    >
                                        <div className="space-y-1.5">
                                            <Label>Ranked Candidates</Label>
                                            {loadingCandidates ? (
                                                <p className="text-xs text-muted-foreground">
                                                    Loading eligible workers...
                                                </p>
                                            ) : candidateList.length > 0 ? (
                                                <div className="max-h-40 space-y-1.5 overflow-y-auto rounded-md border p-2">
                                                    {candidateList.map((c) => (
                                                        <button
                                                            key={c.id}
                                                            type="button"
                                                            onClick={() =>
                                                                assignForm.setData(
                                                                    'worker_id',
                                                                    String(
                                                                        c.id,
                                                                    ),
                                                                )
                                                            }
                                                            className="flex w-full items-center justify-between rounded px-2 py-1 text-left text-xs hover:bg-muted"
                                                        >
                                                            <span>
                                                                {c.display_name}{' '}
                                                                (
                                                                {(
                                                                    c.distance_meters /
                                                                    1000
                                                                ).toFixed(1)}
                                                                km)
                                                            </span>
                                                            <Badge variant="secondary">
                                                                {c.score.toFixed(
                                                                    2,
                                                                )}
                                                            </Badge>
                                                        </button>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-xs text-muted-foreground">
                                                    No ranked candidates in
                                                    range; choose from approved
                                                    workers below.
                                                </p>
                                            )}
                                        </div>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="worker_id">
                                                Worker
                                            </Label>
                                            <select
                                                id="worker_id"
                                                className="h-9 w-full rounded-md border bg-background px-3 text-sm"
                                                value={
                                                    assignForm.data.worker_id
                                                }
                                                onChange={(e) =>
                                                    assignForm.setData(
                                                        'worker_id',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                            >
                                                <option value="">
                                                    Select worker...
                                                </option>
                                                {onlineWorkers.map((w) => (
                                                    <option
                                                        key={w.id}
                                                        value={w.id}
                                                    >
                                                        {w.display_name} (
                                                        {w.worker_code}) —{' '}
                                                        {w.availability_status}
                                                    </option>
                                                ))}
                                            </select>
                                            <InputError
                                                message={
                                                    assignForm.errors.worker_id
                                                }
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="override_reason">
                                                Override Reason (optional)
                                            </Label>
                                            <Input
                                                id="override_reason"
                                                value={
                                                    assignForm.data
                                                        .override_reason
                                                }
                                                onChange={(e) =>
                                                    assignForm.setData(
                                                        'override_reason',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Manual ops override"
                                            />
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Button
                                                type="submit"
                                                size="sm"
                                                disabled={assignForm.processing}
                                            >
                                                Confirm Assignment
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="ghost"
                                                onClick={() =>
                                                    setSelectedBooking(null)
                                                }
                                            >
                                                Cancel
                                            </Button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        )}

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">
                                    Approved Workers ({onlineWorkers.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2.5">
                                {onlineWorkers.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">
                                        No approved workers found.
                                    </p>
                                ) : (
                                    onlineWorkers.map((worker) => (
                                        <div
                                            key={worker.id}
                                            className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                                        >
                                            <div>
                                                <p className="font-medium">
                                                    {worker.display_name}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {worker.worker_code}
                                                    {worker.home_zone_name
                                                        ? ` • ${worker.home_zone_name}`
                                                        : ''}
                                                </p>
                                            </div>
                                            <StatusBadge
                                                status={
                                                    worker.availability_status
                                                }
                                            />
                                        </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}

AdminDispatchIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Live Dispatch', href: index() },
    ],
};
