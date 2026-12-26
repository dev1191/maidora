import { Head, Link, router, useForm } from '@inertiajs/react';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useEcho } from '@laravel/echo-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppSelect } from '@/components/app-select';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes/admin';
import { show as bookingShow } from '@/routes/admin/bookings';
import { assign, candidates, index } from '@/routes/admin/dispatch';
import { AutoDispatchDialog } from './partials/auto-dispatch-dialog';
import { DispatchStats } from './partials/dispatch-stats';
import { ManualAssignCard } from './partials/manual-assign-card';
import { OnlineWorkersCard } from './partials/online-workers-card';
import type {
    DispatchBooking,
    OnlineWorker,
    RankedCandidate,
} from './partials/types';

type Props = {
    activeBookings: PaginatedResponse<DispatchBooking>;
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

    async function fetchCandidates(
        bookingId: number,
    ): Promise<RankedCandidate[]> {
        try {
            const response = await fetch(
                candidates.url({ query: { booking_id: bookingId } }),
                {
                    headers: { Accept: 'application/json' },
                },
            );
            if (!response.ok) {
                return [];
            }
            const payload = (await response.json()) as {
                candidates?: RankedCandidate[];
            };
            return payload.candidates ?? [];
        } catch {
            return [];
        }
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
            setCandidateList(await fetchCandidates(booking.id));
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

    const [confirmDispatchBooking, setConfirmDispatchBooking] =
        useState<DispatchBooking | null>(null);

    // Realtime writes can arrive in bursts (50K events). Coalesce them into
    // at most one partial reload every 800ms, never overlap reloads, and
    // pause while the tab is hidden or the operator paused live updates.
    const [livePaused, setLivePaused] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const reloadTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const reloadInFlight = useRef(false);
    const reloadPending = useRef(false);
    const pausedRef = useRef(false);

    function isPaused() {
        return pausedRef.current || document.hidden;
    }

    function scheduleReload() {
        if (isPaused()) {
            reloadPending.current = true;
            return;
        }
        if (reloadTimer.current) {
            clearTimeout(reloadTimer.current);
        }
        reloadTimer.current = setTimeout(runReload, 800);
    }

    function runReload() {
        reloadTimer.current = null;
        if (isPaused()) {
            reloadPending.current = true;
            return;
        }
        if (reloadInFlight.current) {
            reloadPending.current = true;
            return;
        }
        reloadInFlight.current = true;
        reloadPending.current = false;
        setIsUpdating(true);
        router.reload({
            only: ['stats', 'activeBookings', 'onlineWorkers'],
            onFinish: () => {
                reloadInFlight.current = false;
                setIsUpdating(false);
                if (reloadPending.current) {
                    reloadPending.current = false;
                    scheduleReload();
                }
            },
        });
    }

    useEffect(() => {
        pausedRef.current = livePaused;
        if (!livePaused && reloadPending.current && !document.hidden) {
            scheduleReload();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [livePaused]);

    useEffect(() => {
        function onVisibilityChange() {
            if (
                !document.hidden &&
                reloadPending.current &&
                !pausedRef.current
            ) {
                scheduleReload();
            }
        }
        document.addEventListener('visibilitychange', onVisibilityChange);
        return () => {
            document.removeEventListener(
                'visibilitychange',
                onVisibilityChange,
            );
            if (reloadTimer.current) {
                clearTimeout(reloadTimer.current);
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEcho('admin.dispatch', '.dispatch.updated', scheduleReload);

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
                        <div className="flex items-center gap-2">
                            <AppButton
                                type="button"
                                size="sm"
                                variant="outline"
                                aria-pressed={livePaused}
                                onClick={() => setLivePaused((v) => !v)}
                            >
                                {livePaused ? (
                                    <>
                                        <Play className="mr-1.5 h-3.5 w-3.5" />
                                        Paused
                                    </>
                                ) : (
                                    <>
                                        <Pause className="mr-1.5 h-3.5 w-3.5" />
                                        Live
                                    </>
                                )}
                            </AppButton>
                            <span
                                aria-live="polite"
                                className="text-xs text-muted-foreground"
                            >
                                {isUpdating ? 'Updating…' : ''}
                            </span>
                        </div>
                        <div className="w-44">
                            <AppSelect
                                value={filters.zone_id}
                                onValueChange={(value) =>
                                    applyFilter({ zone_id: value })
                                }
                                options={[
                                    { value: '', label: 'All Zones' },
                                    ...zones.map((zone) => ({
                                        value: String(zone.id),
                                        label: zone.name,
                                    })),
                                ]}
                            />
                        </div>

                        <div className="w-48">
                            <AppSelect
                                value={filters.status}
                                onValueChange={(value) =>
                                    applyFilter({ status: value })
                                }
                                options={[
                                    { value: '', label: 'All Active Statuses' },
                                    { value: 'pending', label: 'Pending' },
                                    { value: 'searching', label: 'Searching' },
                                    { value: 'assigned', label: 'Assigned' },
                                    { value: 'accepted', label: 'Accepted' },
                                    { value: 'arriving', label: 'Arriving' },
                                    { value: 'arrived', label: 'Arrived' },
                                    {
                                        value: 'in_progress',
                                        label: 'In Progress',
                                    },
                                    { value: 'failed', label: 'Failed' },
                                ]}
                            />
                        </div>
                    </div>
                </div>

                <DispatchStats stats={stats} />

                <div className="grid gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="text-base">
                                Active Dispatch Queue ({activeBookings.total})
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="divide-y divide-border">
                            {activeBookings.data.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    No active or pending bookings match the
                                    selected filters.
                                </p>
                            ) : (
                                <>
                                    {activeBookings.data.map((booking) => (
                                        <div
                                            key={booking.id}
                                            className="flex flex-col gap-3 py-3 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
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
                                                    {booking.customer_name},{' '}
                                                    {booking.items_summary ||
                                                        'Service'}{' '}
                                                    ({booking.duration_minutes}
                                                    m)
                                                </p>
                                                {booking.assigned_worker && (
                                                    <p className="text-xs text-muted-foreground">
                                                        Worker:{' '}
                                                        {
                                                            booking
                                                                .assigned_worker
                                                                .display_name
                                                        }{' '}
                                                        (
                                                        {
                                                            booking
                                                                .assigned_worker
                                                                .worker_code
                                                        }
                                                        ) —{' '}
                                                        {
                                                            booking.assignment_status
                                                        }
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex flex-wrap items-center gap-2">
                                                {[
                                                    'pending',
                                                    'searching',
                                                ].includes(booking.status) && (
                                                    <AppButton
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={async () => {
                                                            setConfirmDispatchBooking(
                                                                booking,
                                                            );
                                                            if (
                                                                booking.booking_type ===
                                                                'instant'
                                                            ) {
                                                                setLoadingCandidates(
                                                                    true,
                                                                );
                                                                try {
                                                                    setCandidateList(
                                                                        await fetchCandidates(
                                                                            booking.id,
                                                                        ),
                                                                    );
                                                                } finally {
                                                                    setLoadingCandidates(
                                                                        false,
                                                                    );
                                                                }
                                                            }
                                                        }}
                                                    >
                                                        Run Auto-Dispatch
                                                    </AppButton>
                                                )}
                                                {[
                                                    'pending',
                                                    'searching',
                                                    'assigned',
                                                ].includes(booking.status) && (
                                                    <AppButton
                                                        type="button"
                                                        size="sm"
                                                        onClick={() =>
                                                            openAssignPanel(
                                                                booking,
                                                            )
                                                        }
                                                    >
                                                        Assign Worker
                                                    </AppButton>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                    <div className="pt-2">
                                        <DataTablePagination
                                            paginated={activeBookings}
                                        />
                                    </div>
                                </>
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
                                                    Loading eligible workers…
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

                                        <ManualAssignCard
                                            booking={selectedBooking}
                                            onlineWorkers={onlineWorkers}
                                            onClose={() =>
                                                setSelectedBooking(null)
                                            }
                                        />
                                    </form>
                                </CardContent>
                            </Card>
                        )}

                        <OnlineWorkersCard workers={onlineWorkers} />
                    </div>
                </div>
            </div>
            <AutoDispatchDialog
                booking={confirmDispatchBooking}
                onlineWorkersCount={onlineWorkers.length}
                candidates={candidateList}
                loadingCandidates={loadingCandidates}
                onSearchWorkers={async () => {
                    if (!confirmDispatchBooking) {
                        return;
                    }
                    setLoadingCandidates(true);
                    try {
                        setCandidateList(
                            await fetchCandidates(confirmDispatchBooking.id),
                        );
                    } finally {
                        setLoadingCandidates(false);
                    }
                }}
                onClose={() => setConfirmDispatchBooking(null)}
            />
        </>
    );
}

AdminDispatchIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Live Dispatch', href: index() },
    ],
};
