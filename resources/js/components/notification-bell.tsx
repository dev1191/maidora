import { router, usePage } from '@inertiajs/react';
import { Bell, CheckCheck, Download, Trash2 } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type NotificationItem = {
    id: string;
    title: string;
    message: string | null;
    url: string | null;
    read_at: string | null;
    created_at: string | null;
};

type NotificationsProp = {
    unread_count: number;
    items: NotificationItem[];
};

export function NotificationBell() {
    const { notifications } = usePage<{ notifications?: NotificationsProp }>()
        .props;
    const unreadCount = notifications?.unread_count ?? 0;
    const items = notifications?.items ?? [];

    function openTarget(url: string) {
        if (url.endsWith('.xlsx') || url.includes('/storage/')) {
            window.open(url, '_blank', 'noopener,noreferrer');
            return;
        }
        router.visit(url);
    }

    function handleItemClick(item: NotificationItem) {
        if (!item.read_at) {
            router.patch(
                `/admin/notifications/${item.id}/read`,
                {},
                {
                    preserveScroll: true,
                    onSuccess: () => {
                        if (item.url) {
                            openTarget(item.url);
                        }
                    },
                },
            );
            return;
        }

        if (item.url) {
            openTarget(item.url);
        }
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                    <Bell className="size-4" />
                    {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 inline-flex min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground tabular-nums">
                            {unreadCount > 99 ? '99+' : unreadCount}
                        </span>
                    )}
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                className="w-96 overflow-hidden rounded-xl border border-border p-0 shadow-lg"
            >
                <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">
                            Notifications
                        </span>
                        {unreadCount > 0 && (
                            <span className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground tabular-nums">
                                {unreadCount}
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-1">
                        {unreadCount > 0 && (
                            <button
                                type="button"
                                onClick={() =>
                                    router.post(
                                        '/admin/notifications/read-all',
                                        {},
                                        { preserveScroll: true },
                                    )
                                }
                                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                            >
                                <CheckCheck className="size-3.5" />
                                <span>Mark all read</span>
                            </button>
                        )}
                        {items.length > 0 && (
                            <button
                                type="button"
                                onClick={() =>
                                    router.delete('/admin/notifications', {
                                        preserveScroll: true,
                                    })
                                }
                                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                            >
                                <Trash2 className="size-3.5" />
                                <span>Clear all</span>
                            </button>
                        )}
                    </div>
                </div>

                <div className="max-h-80 divide-y divide-border overflow-y-auto bg-background">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
                            <Bell className="mb-2 size-5 text-muted-foreground/60" />
                            <p className="text-xs font-medium text-foreground">
                                All caught up
                            </p>
                            <p className="text-xs text-muted-foreground">
                                No notifications to show right now.
                            </p>
                        </div>
                    ) : (
                        items.map((item) => {
                            const isUnread = !item.read_at;
                            const isDownload = Boolean(
                                item.url &&
                                (item.url.endsWith('.xlsx') ||
                                    item.url.includes('/storage/')),
                            );

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleItemClick(item)}
                                    className={`flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none ${
                                        isUnread
                                            ? 'border-l-2 border-l-primary bg-primary/[0.03]'
                                            : ''
                                    }`}
                                >
                                    <div className="min-w-0 flex-1 space-y-0.5">
                                        <p
                                            className={`truncate text-sm ${
                                                isUnread
                                                    ? 'font-semibold text-foreground'
                                                    : 'font-medium text-foreground/80'
                                            }`}
                                        >
                                            {item.title}
                                        </p>
                                        {item.message && (
                                            <p className="line-clamp-2 text-xs text-muted-foreground">
                                                {item.message}
                                            </p>
                                        )}
                                    </div>
                                    {isDownload && (
                                        <Download className="mt-0.5 size-4 shrink-0 text-primary" />
                                    )}
                                </button>
                            );
                        })
                    )}
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
