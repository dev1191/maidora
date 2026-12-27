import { Head, router } from '@inertiajs/react';
import { Bell, CheckCheck, Clock, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    clearAll,
    read,
    readAll,
} from '@/routes/admin/notifications';
import { NotificationTable } from './partials/notification-table';
import type { NotificationRow } from './partials/types';

export default function AdminNotifications({
    notifications,
}: {
    notifications: PaginatedResponse<NotificationRow>;
}) {
    const [markingAll, setMarkingAll] = useState(false);
    const [clearing, setClearing] = useState(false);
    const [clearDialogOpen, setClearDialogOpen] = useState(false);
    const [markingId, setMarkingId] = useState<string | null>(null);

    const unreadCount = notifications.data.filter((n) => !n.read_at).length;

    const handleMarkAllRead = () => {
        setMarkingAll(true);
        router.post(
            readAll().url,
            {},
            {
                preserveScroll: true,
                onFinish: () => setMarkingAll(false),
            },
        );
    };

    const handleMarkRead = (id: string) => {
        setMarkingId(id);
        router.patch(
            read(id).url,
            {},
            {
                preserveScroll: true,
                onFinish: () => setMarkingId(null),
            },
        );
    };

    const handleConfirmClearAll = () => {
        setClearing(true);
        router.delete(clearAll().url, {
            preserveScroll: true,
            onSuccess: () => setClearDialogOpen(false),
            onFinish: () => setClearing(false),
        });
    };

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
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={unreadCount === 0}
                            loading={markingAll}
                            onClick={handleMarkAllRead}
                        >
                            <CheckCheck className="mr-1.5 size-3.5" />
                            Mark All as Read
                        </AppButton>
                        <AppButton
                            type="button"
                            size="sm"
                            variant="destructive"
                            disabled={notifications.total === 0}
                            onClick={() => setClearDialogOpen(true)}
                        >
                            <Trash2 className="mr-1.5 size-3.5" />
                            Clear All
                        </AppButton>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Total Notifications
                            </CardTitle>
                            <Bell className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {notifications.total}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                All notifications
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Unread (Page)
                            </CardTitle>
                            <Clock className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {unreadCount}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Not yet read
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Notification History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <NotificationTable
                            notifications={notifications}
                            markingId={markingId}
                            onMarkRead={handleMarkRead}
                        />
                    </CardContent>
                </Card>
            </div>

            <AppAlertDialog
                open={clearDialogOpen}
                onOpenChange={setClearDialogOpen}
                title="Clear all notifications?"
                description="This will permanently delete all your notifications. This action cannot be undone."
                loading={clearing}
                onConfirm={handleConfirmClearAll}
            />
        </>
    );
}
