import { Link } from '@inertiajs/react';
import { Activity, ChevronRight, Mail } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { index as contentIndex } from '@/routes/admin/content';
import type { OverviewMetrics } from './overview-kpi-grid';

export type RecentContactItem = {
    id: number;
    name: string;
    subject: string;
    status: string;
    created_at: string;
};

export function OverviewActivityPanels({
    metrics,
    recentContacts,
    selectedZoneName,
    canManageContent,
}: {
    metrics: OverviewMetrics;
    recentContacts: RecentContactItem[];
    selectedZoneName: string | null;
    canManageContent: boolean;
}) {
    return (
        <div className="grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-7">
                <CardHeader className="flex flex-row items-start justify-between gap-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <CardTitle className="text-base">
                                Recent Contact Submissions
                            </CardTitle>
                        </div>
                        <CardDescription>
                            Latest customer and partner inquiries.
                        </CardDescription>
                    </div>
                    {canManageContent && (
                        <AppButton asChild size="sm" variant="outline">
                            <Link href={contentIndex()}>
                                View all
                                <ChevronRight className="ml-1 h-3 w-3" />
                            </Link>
                        </AppButton>
                    )}
                </CardHeader>
                <CardContent className="divide-y divide-border">
                    {recentContacts.length === 0 ? (
                        <p className="py-4 text-sm text-muted-foreground">
                            No contact submissions yet.
                        </p>
                    ) : (
                        recentContacts.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                            >
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        {item.subject}
                                    </p>
                                    <p className="truncate text-xs text-muted-foreground tabular-nums">
                                        {item.name} — {item.created_at}
                                    </p>
                                </div>
                                <Badge variant="secondary">{item.status}</Badge>
                            </div>
                        ))
                    )}
                </CardContent>
            </Card>

            <Card className="lg:col-span-5">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                        <Activity className="h-4 w-4 text-muted-foreground" />
                        Platform Directory
                    </CardTitle>
                    <CardDescription>
                        Active accounts and published content.
                    </CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border text-sm">
                    <div className="flex justify-between py-2.5 first:pt-0">
                        <span className="text-muted-foreground">Customers</span>
                        <span className="font-medium text-foreground tabular-nums">
                            {metrics.customerCount}
                        </span>
                    </div>
                    <div className="flex justify-between py-2.5">
                        <span className="text-muted-foreground">
                            Workers
                            {selectedZoneName ? ` (${selectedZoneName})` : ''}
                        </span>
                        <span className="font-medium text-foreground tabular-nums">
                            {metrics.workerCount}
                        </span>
                    </div>
                    <div className="flex justify-between py-2.5">
                        <span className="text-muted-foreground">
                            Staff & Admins
                        </span>
                        <span className="font-medium text-foreground tabular-nums">
                            {metrics.staffCount}
                        </span>
                    </div>
                    <div className="flex justify-between py-2.5 last:pb-0">
                        <span className="text-muted-foreground">
                            Published FAQs
                        </span>
                        <span className="font-medium text-foreground tabular-nums">
                            {metrics.publishedFaqsCount}
                        </span>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
