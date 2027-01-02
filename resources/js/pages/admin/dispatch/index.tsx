/* Hallmark · dropped href={bookingShow( booking.id, )}, onClick={() => assignForm.setData( "worker_id", String( c.id, ), ) }, onClick={() => openAssignPanel( booking, ) }, onClose={() => setSelectedBooking(null) }, onSubmit={submitManualAssign}, onSearchWorkers={async () => { if (!confirmDispatchBooking) { return; } setLoadingCandidates(true); try { setCandidateList( await fetchCandidates(confirmDispatchBooking.id), ); } finally { setLoadingCandidates(false); } }}, onValueChange={(value) => applyFilter({ status: value }) }, onValueChange={(value) => applyFilter({ zone_id: value }) } · queue extracted to dispatch-queue-card and duplicate inline assign form removed; booking link and openAssignPanel now live in queue card, ManualAssignCard drawer submits same worker_id and override_reason fields to same assign route, onSearchWorkers now delegates to guarded loadCandidates */

import { Head, router } from '@inertiajs/react';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useEcho } from '@laravel/echo-react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dashboard } from '@/routes/admin';
import { candidates, index } from '@/routes/admin/dispatch';
import { AutoDispatchDialog } from './partials/auto-dispatch-dialog';
import { DispatchQueueCard } from './partials/dispatch-queue-card';
import { DispatchStats } from './partials/dispatch-stats';
import { LiveWorkersMap } from './partials/live-workers-map';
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
    filters: { zone_id: string; status: string; date: string };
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
    const { t } = useTranslation('admin');
    const [selectedBooking, setSelectedBooking] =
        useState<DispatchBooking | null>(null);
    const [candidateList, setCandidateList] = useState<RankedCandidate[]>([]);
    const [loadingCandidates, setLoadingCandidates] = useState(false);
    const [activeTab, setActiveTab] = useState('queue');
    const [queueLoading, setQueueLoading] = useState(false);
    const candidateFetchRef = useRef(0);

    function applyFilter(next: {
        zone_id?: string;
        status?: string;
        date?: string;
    }) {
        setQueueLoading(true);
        router.get(
            index.url({
                query: {
                    zone_id: next.zone_id ?? filters.zone_id,
                    status: next.status ?? filters.status,
                    date: next.date ?? filters.date,
                },
            }),
            {},
            {
                preserveState: true,
                replace: true,
                onFinish: () => setQueueLoading(false),
            },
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

    async function loadCandidates(bookingId: number) {
        const fetchId = ++candidateFetchRef.current;
        setCandidateList([]);
        setLoadingCandidates(true);
        try {
            const list = await fetchCandidates(bookingId);
            if (candidateFetchRef.current === fetchId) {
                setCandidateList(list);
            }
        } finally {
            if (candidateFetchRef.current === fetchId) {
                setLoadingCandidates(false);
            }
        }
    }

    async function openAssignPanel(booking: DispatchBooking) {
        setSelectedBooking(booking);
        await loadCandidates(booking.id);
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

    useEffect(() => {
        if (livePaused) {
            return;
        }
        const timer = window.setInterval(() => {
            router.reload({
                only: ['onlineWorkers', 'stats', 'activeBookings'],
            });
        }, 30000);
        return () => window.clearInterval(timer);
    }, [livePaused]);

    return (
        <>
            <Head title={t('dispatch.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1.5">
                        <div className="flex items-center gap-2.5">
                            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                                {t('dispatch.title')}
                            </h1>
                            <Badge
                                variant={livePaused ? 'secondary' : 'success'}
                                className="gap-1.5 text-xs"
                            >
                                <span
                                    aria-hidden="true"
                                    className={`size-1.5 rounded-full ${
                                        livePaused
                                            ? 'bg-muted-foreground'
                                            : 'bg-emerald-500 motion-safe:animate-pulse motion-reduce:animate-none'
                                    }`}
                                />
                                {livePaused
                                    ? t('dispatch.live_update.paused')
                                    : t('dispatch.live_update.live')}
                            </Badge>
                        </div>
                        <p className="max-w-2xl text-sm text-muted-foreground">
                            {t('dispatch.subtitle')}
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
                                        {t(
                                            'dispatch.live_update.resume_updates',
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <Pause className="mr-1.5 h-3.5 w-3.5" />
                                        {t(
                                            'dispatch.live_update.pause_updates',
                                        )}
                                    </>
                                )}
                            </AppButton>
                            <span
                                aria-live="polite"
                                className="text-xs text-muted-foreground"
                            >
                                {isUpdating
                                    ? t('dispatch.live_update.updating')
                                    : ''}
                            </span>
                        </div>
                        <div className="flex items-center gap-1">
                            <AppButton
                                type="button"
                                size="sm"
                                variant={
                                    (filters.date || 'today') === 'today'
                                        ? 'default'
                                        : 'outline'
                                }
                                onClick={() => applyFilter({ date: 'today' })}
                            >
                                Today
                            </AppButton>
                            <AppButton
                                type="button"
                                size="sm"
                                variant={
                                    filters.date === 'all'
                                        ? 'default'
                                        : 'outline'
                                }
                                onClick={() => applyFilter({ date: 'all' })}
                            >
                                All Active
                            </AppButton>
                        </div>

                        <div className="flex items-center gap-2">
                            <Label htmlFor="dispatch-zone-filter">
                                {t('dispatch.filters.zone')}
                            </Label>
                            <AppSelect
                                id="dispatch-zone-filter"
                                containerClassName="w-36"
                                value={filters.zone_id || 'all'}
                                onValueChange={(value) =>
                                    applyFilter({
                                        zone_id: value === 'all' ? '' : value,
                                    })
                                }
                                options={[
                                    {
                                        value: 'all',
                                        label: t('dispatch.filters.all_zones'),
                                    },
                                    ...zones.map((zone) => ({
                                        value: String(zone.id),
                                        label: zone.name,
                                    })),
                                ]}
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <Label htmlFor="dispatch-status-filter">
                                {t('dispatch.filters.booking_status')}
                            </Label>
                            <AppSelect
                                id="dispatch-status-filter"
                                containerClassName="w-48"
                                value={filters.status || 'all'}
                                onValueChange={(value) =>
                                    applyFilter({
                                        status: value === 'all' ? '' : value,
                                    })
                                }
                                options={[
                                    {
                                        value: 'all',
                                        label: t(
                                            'dispatch.filters.all_statuses',
                                        ),
                                    },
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

                    <DispatchStats
                        stats={stats}
                        activeStatus={filters.status}
                        onSelectStatus={(status) => applyFilter({ status })}
                        onSelectWorkers={() => setActiveTab('workers')}
                    />
                </header>

                <div className="grid items-start gap-6 lg:grid-cols-12">
                    <div className="lg:sticky lg:top-4 lg:col-span-7">
                        <LiveWorkersMap
                            workers={onlineWorkers}
                            loading={queueLoading}
                        />
                    </div>

                    <div className="flex flex-col gap-6 lg:col-span-5">
                        <Tabs
                            value={activeTab}
                            onValueChange={setActiveTab}
                            className="w-full space-y-3"
                        >
                            <TabsList>
                                <TabsTrigger value="queue">
                                    {t('dispatch.tabs.queue', {
                                        total: activeBookings.total,
                                    })}
                                </TabsTrigger>
                                <TabsTrigger value="workers">
                                    {t('dispatch.tabs.workers', {
                                        count: onlineWorkers.length,
                                    })}
                                </TabsTrigger>
                            </TabsList>

                            <TabsContent value="queue" className="mt-0">
                                <DispatchQueueCard
                                    bookings={activeBookings}
                                    loading={queueLoading}
                                    onRunAutoDispatch={async (booking) => {
                                        setConfirmDispatchBooking(booking);
                                        candidateFetchRef.current += 1;
                                        setCandidateList([]);
                                        setLoadingCandidates(false);
                                        if (
                                            booking.booking_type === 'instant'
                                        ) {
                                            await loadCandidates(booking.id);
                                        }
                                    }}
                                    openAssignPanel={openAssignPanel}
                                />
                            </TabsContent>
                            <TabsContent value="workers" className="mt-0">
                                <OnlineWorkersCard
                                    workers={onlineWorkers}
                                    loading={queueLoading}
                                />
                            </TabsContent>
                        </Tabs>

                        {selectedBooking && (
                            <ManualAssignCard
                                booking={selectedBooking}
                                onlineWorkers={onlineWorkers}
                                candidates={candidateList}
                                loadingCandidates={loadingCandidates}
                                onClose={() => setSelectedBooking(null)}
                            />
                        )}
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
                    await loadCandidates(confirmDispatchBooking.id);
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
