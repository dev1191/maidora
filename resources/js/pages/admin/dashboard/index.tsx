import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEcho } from '@laravel/echo-react';
import { BarChart3, FileText, MapPin, RefreshCw, Settings } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppSelect } from '@/components/app-select';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { dashboard } from '@/routes/admin';
import { index as contentIndex } from '@/routes/admin/content';
import { refresh as refreshDashboard } from '@/routes/admin/dashboard';
import { edit as settingsEdit } from '@/routes/admin/settings';
import {
    OverviewActivityPanels,
    type RecentContactItem,
} from './partials/overview-activity-panels';
import {
    OverviewKpiGrid,
    type OverviewMetrics,
} from './partials/overview-kpi-grid';

type ZoneOption = {
    id: number;
    name: string;
    code: string;
};

type Props = {
    metrics: OverviewMetrics;
    recentContacts: RecentContactItem[];
    zones?: ZoneOption[];
    selectedZoneId?: number | null;
    lastUpdatedAt?: string | null;
};

export default function AdminDashboard({
    metrics,
    recentContacts,
    zones = [],
    selectedZoneId = null,
    lastUpdatedAt = null,
}: Props) {
    const { name, auth } = usePage().props;
    const { t } = useTranslation(['admin', 'common']);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isFiltering, setIsFiltering] = useState(false);

    const permissions = new Set(auth.permissions ?? []);
    const isSuperAdmin = (auth.roles ?? []).includes('super_admin');
    const can = (perm: string): boolean =>
        isSuperAdmin || permissions.has(perm);

    const formattedLastUpdated = useMemo(() => {
        if (!lastUpdatedAt) {
            return null;
        }

        const parsed = new Date(lastUpdatedAt);
        if (Number.isNaN(parsed.getTime())) {
            return null;
        }

        return parsed.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
        });
    }, [lastUpdatedAt]);

    const zoneOptions = useMemo(
        () => [
            { value: 'all', label: t('admin:dashboard.all_service_areas') },
            ...zones.map((zone) => ({
                value: String(zone.id),
                label: zone.name,
            })),
        ],
        [zones, t],
    );

    const selectedZoneName = useMemo(() => {
        if (!selectedZoneId) {
            return null;
        }

        return zones.find((z) => z.id === selectedZoneId)?.name ?? null;
    }, [selectedZoneId, zones]);

    const handleZoneChange = (value: string) => {
        router.get(
            dashboard().url,
            value === 'all' ? {} : { zone_id: Number(value) },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                onStart: () => setIsFiltering(true),
                onFinish: () => setIsFiltering(false),
            },
        );
    };

    const handleRefresh = useCallback(() => {
        setIsRefreshing(true);
        router.post(
            refreshDashboard().url,
            {
                page: 'overview',
                ...(selectedZoneId ? { zone_id: selectedZoneId } : {}),
            },
            {
                preserveScroll: true,
                preserveState: true,
                onFinish: () => setIsRefreshing(false),
            },
        );
    }, [selectedZoneId]);

    useEcho(
        'admin.dashboard',
        '.dashboard.metrics.updated',
        () => {
            handleRefresh();
        },
        [handleRefresh],
    );

    const analyticsHref = selectedZoneId
        ? `/admin/dashboard/analytics?zone_id=${selectedZoneId}`
        : '/admin/dashboard/analytics';

    return (
        <>
            <Head title="Admin Overview" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                            {t('admin:dashboard.overview_title', { name })}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {selectedZoneName
                                ? t('admin:dashboard.overview_subtitle_zone', {
                                      zone: selectedZoneName,
                                  })
                                : t('admin:dashboard.overview_subtitle')}
                            {formattedLastUpdated
                                ? ` ${t('admin:dashboard.updated_at', {
                                      time: formattedLastUpdated,
                                  })}`
                                : ''}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        {zones.length > 0 && (
                            <div className="flex items-center gap-1.5">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <AppSelect
                                    aria-label="Filter by service area"
                                    value={
                                        selectedZoneId
                                            ? String(selectedZoneId)
                                            : 'all'
                                    }
                                    onValueChange={handleZoneChange}
                                    options={zoneOptions}
                                    placeholder="All service areas"
                                    containerClassName="w-48"
                                    className="h-9"
                                />
                            </div>
                        )}
                        <AppButton
                            size="sm"
                            variant="outline"
                            onClick={handleRefresh}
                            loading={isRefreshing}
                        >
                            <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                            {t('common:refresh')}
                        </AppButton>
                        {can('dashboard.analytics') && (
                            <AppButton asChild size="sm" variant="outline">
                                <Link href={analyticsHref}>
                                    <BarChart3 className="mr-1.5 h-3.5 w-3.5" />
                                    {t('admin:nav.analytics')}
                                </Link>
                            </AppButton>
                        )}
                        {can('content.manage') && (
                            <AppButton asChild size="sm" variant="outline">
                                <Link href={contentIndex()}>
                                    <FileText className="mr-1.5 h-3.5 w-3.5" />
                                    {t('admin:nav.content')}
                                </Link>
                            </AppButton>
                        )}
                        {can('settings.manage') && (
                            <AppButton asChild size="sm">
                                <Link href={settingsEdit()}>
                                    <Settings className="mr-1.5 h-3.5 w-3.5" />
                                    {t('admin:nav.settings')}
                                </Link>
                            </AppButton>
                        )}
                    </div>
                </div>

                {isFiltering || isRefreshing ? (
                    <div className="flex flex-col gap-6">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {Array.from({ length: 4 }).map((_, idx) => (
                                <Card key={idx}>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <Skeleton className="h-3.5 w-28" />
                                        <Skeleton className="size-8 rounded-md" />
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        <Skeleton className="h-7 w-24" />
                                        <Skeleton className="h-3 w-32" />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                        <div className="grid gap-6 lg:grid-cols-2">
                            {Array.from({ length: 2 }).map((_, idx) => (
                                <Card key={idx}>
                                    <CardHeader className="pb-3">
                                        <Skeleton className="h-4 w-40" />
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        {Array.from({ length: 4 }).map(
                                            (__, rIdx) => (
                                                <Skeleton
                                                    key={rIdx}
                                                    className="h-10 w-full"
                                                />
                                            ),
                                        )}
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                ) : (
                    <>
                        <OverviewKpiGrid metrics={metrics} />

                        <OverviewActivityPanels
                            metrics={metrics}
                            recentContacts={recentContacts}
                            selectedZoneName={selectedZoneName}
                            canManageContent={can('content.manage')}
                        />
                    </>
                )}
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Overview',
            href: dashboard(),
        },
    ],
};
