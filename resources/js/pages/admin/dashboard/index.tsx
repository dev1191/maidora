import { Head, Link, usePage } from '@inertiajs/react';
import {
    Activity,
    AlertTriangle,
    CalendarCheck,
    CheckCircle2,
    Clock,
    FileText,
    Mail,
    Radio,
    Settings,
    Shield,
    UserCheck,
    Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { dashboard } from '@/routes/admin';
import { index as contentIndex } from '@/routes/admin/content';
import { edit as settingsEdit } from '@/routes/admin/settings';

type Props = {
    metrics: {
        staffCount: number;
        customerCount: number;
        workerCount: number;
        openContactsCount: number;
        publishedFaqsCount: number;
        bookingsToday: number;
        searchingCount: number;
        assignmentLatencyMedianSeconds: number;
        assignmentLatencyP95Seconds: number;
        fulfilmentRatePercent: number;
        workersOnlineCount: number;
        workersIdleCount: number;
        workersBusyCount: number;
        openComplaintsCount: number;
    };
    recentContacts: Array<{
        id: number;
        name: string;
        subject: string;
        status: string;
        created_at: string;
    }>;
};

export default function AdminDashboard({ metrics, recentContacts }: Props) {
    const { name, auth } = usePage().props;
    const permissions = new Set(auth.permissions ?? []);
    const isSuperAdmin = (auth.roles ?? []).includes('super_admin');
    const can = (perm: string): boolean =>
        isSuperAdmin || permissions.has(perm);

    const kpiCards = [
        {
            label: 'Bookings Today',
            value: metrics.bookingsToday,
            sub: `${metrics.searchingCount} searching now`,
            icon: CalendarCheck,
        },
        {
            label: 'Searching Queue',
            value: metrics.searchingCount,
            sub: 'Awaiting worker match',
            icon: Radio,
        },
        {
            label: 'Assign Latency',
            value: `${metrics.assignmentLatencyMedianSeconds}s`,
            sub: `P95: ${metrics.assignmentLatencyP95Seconds}s`,
            icon: Clock,
        },
        {
            label: 'Fulfilment Rate',
            value: `${metrics.fulfilmentRatePercent}%`,
            sub: 'Completed vs terminal',
            icon: CheckCircle2,
        },
        {
            label: 'Workers Online',
            value: metrics.workersOnlineCount,
            sub: `${metrics.workersIdleCount} idle · ${metrics.workersBusyCount} busy`,
            icon: Activity,
        },
        {
            label: 'Open Complaints',
            value: metrics.openComplaintsCount,
            sub: 'Booking issues open',
            icon: AlertTriangle,
        },
    ];

    const cards = [
        {
            label: 'Staff Accounts',
            value: metrics.staffCount,
            icon: Shield,
        },
        {
            label: 'Customer Profiles',
            value: metrics.customerCount,
            icon: Users,
        },
        {
            label: 'Worker Profiles',
            value: metrics.workerCount,
            icon: UserCheck,
        },
        {
            label: 'New Inquiries',
            value: metrics.openContactsCount,
            icon: Mail,
        },
        {
            label: 'Published FAQs',
            value: metrics.publishedFaqsCount,
            icon: FileText,
        },
    ];

    return (
        <>
            <Head title="Admin Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {name} Operations Portal
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Phase 1 foundation active — identity, roles, public
                            content, and platform settings.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {can('content.manage') && (
                            <Button asChild variant="outline" size="sm">
                                <Link href={contentIndex()}>
                                    <FileText className="mr-2 size-4" />
                                    Manage Content
                                </Link>
                            </Button>
                        )}
                        {can('settings.manage') && (
                            <Button asChild size="sm">
                                <Link href={settingsEdit()}>
                                    <Settings className="mr-2 size-4" />
                                    Platform Settings
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                    {kpiCards.map((kpi) => (
                        <Card key={kpi.label}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardDescription>{kpi.label}</CardDescription>
                                <kpi.icon className="size-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold tabular-nums">
                                    {kpi.value}
                                </div>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {kpi.sub}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {cards.map((card) => (
                        <Card key={card.label}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardDescription>{card.label}</CardDescription>
                                <card.icon className="size-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {card.value}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Contact Inquiries</CardTitle>
                        <CardDescription>
                            Latest submissions received through the public
                            website contact form.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {recentContacts.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                No contact submissions yet.
                            </p>
                        ) : (
                            <div className="divide-y">
                                {recentContacts.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between py-3 text-sm"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                {item.subject}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {item.name}
                                            </p>
                                        </div>
                                        <Badge variant="secondary">
                                            {item.status}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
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
    ],
};
