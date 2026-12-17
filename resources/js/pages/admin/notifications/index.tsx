import { Head, Link, usePage } from '@inertiajs/react';
import {
    Bell,
    Clock,
    Trash2,
    CheckCircle2,
    ChevronRight,
} from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { notifications } from '@/routes/admin';

export default function AdminNotifications({
    notifications: notificationList,
}: {
    notifications: {
        data: Array<{
            id: string;
            type: string;
            data: Record<string, unknown>;
            read_at: string | null;
            created_at: string;
        }>;
        links: Record<string, unknown>;
        meta: Record<string, unknown>;
    };
}) {
    const unreadCount = notificationList.data.filter(
        (n) => !n.read_at,
    ).length;

    return (
        <>
            <Head title="Notifications" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                            Notifications
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            System notifications and activity alerts.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <AppButton
                            asChild
                            size="sm"
                            variant={unreadCount > 0 ? 'destructive' : 'outline'}
                            onClick={() => {
                                // Mark all read handled via route
                            }}
                        >
                            <Bell className="mr-1.5 h-3.5 w-3.5" />
                            Mark All as Read
                        </AppButton>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Total Notifications
                            </CardTitle>
                            <Bell className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {notificationList.data.length}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                All notifications
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Unread
                            </CardTitle>
                            <Clock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {unreadCount}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                Not yet read
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 lg:grid-cols-12">
                    <Card className="lg:col-span-12">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Notification History
                            </CardTitle>
                            <div className="flex items-center gap-2">
                                <AppButton
                                    asChild
                                    size="sm"
                                    variant="outline"
                                    onClick={() => {
                                        // Clear all handled via route
                                    }}
                                >
                                    <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                                    Clear All
                                </AppButton>
                            </div>
                        </CardHeader>
                        <CardContent className="divide-y divide-border">
                            {notificationList.data.length === 0 ? (
                                <p className="py-4 text-sm text-muted-foreground">
                                    No notifications yet.
                                </p>
                            ) : (
                                notificationList.data.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                                    >
                                        <div className="flex items-start gap-4 min-w-0">
                                            <div className="flex-shrink-0">
                                                {!notification.read_at ? (
                                                    <div className="h-3 w-3 rounded-full bg-blue-500" />
                                                ) : (
                                                    <div className="h-3 w-3 rounded-full text-green-500">
                                                        <CheckCircle2 className="h-2.5 w-2.5" />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-medium text-foreground truncate">
                                                    {notification.type}
                                                </p>
                                                <p className="text-xs text-muted-foreground truncate">
                                                    {notification.created_at}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {!notification.read_at && (
                                                <AppButton
                                                    asChild
                                                    size="sm"
                                                    variant="ghost"
                                                >
                                                    <Link
                                                        href={`${notifications(notification.id)}`}
                                                    >
                                                        Mark Read
                                                        <ChevronRight
                                                            className="ml-1 h-3 w-3"
                                                        />
                                                    </Link>
                                                </AppButton>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
