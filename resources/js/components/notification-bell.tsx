import { router, usePage } from '@inertiajs/react';
import { Bell, CheckCheck } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    read as markRead,
    readAll as markAllRead,
} from '@/routes/admin/notifications';

type NotificationItem = {
    id: string;
    title: string;
    message: string;
    url: string | null;
    read_at: string | null;
    created_at: string | null;
};

type SharedNotifications = {
    unread_count: number;
    items: NotificationItem[];
};

export function NotificationBell() {
    const { notifications } = usePage<{ notifications?: SharedNotifications }>()
        .props;
    const unreadCount = notifications?.unread_count ?? 0;
    const items = notifications?.items ?? [];

    function handleItemClick(item: NotificationItem) {
        if (!item.read_at) {
            router.patch(
                markRead.url(item.id),
                {},
                {
                    preserveScroll: true,
                    onSuccess: () => {
                        if (item.url) {
                            router.visit(item.url);
                        }
                    },
                },
            );
            return;
        }

        if (item.url) {
            router.visit(item.url);
        }
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                    <Bell className="h-4 w-4" />
                    {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 inline-flex min-w-[18px] items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground tabular-nums">
                            {unreadCount > 99 ? '99+' : unreadCount}
                        </span>
                    )}
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-0">
                <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
                    <span className="text-sm font-semibold text-foreground">
                        Notifications
                    </span>
                    {unreadCount > 0 && (
                        <button
                            type="button"
                            onClick={() =>
                                router.post(
                                    markAllRead.url(),
                                    {},
                                    { preserveScroll: true },
                                )
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                        >
                            <CheckCheck className="h-3.5 w-3.5" />
                            Mark all read
                        </button>
                    )}
                </div>

                <div className="max-h-80 divide-y divide-border overflow-y-auto">
                    {items.length === 0 ? (
                        <p className="px-4 py-6 text-center text-xs text-muted-foreground">
                            No notifications yet.
                        </p>
                    ) : (
                        items.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => handleItemClick(item)}
                                className={`flex w-full flex-col gap-0.5 px-3.5 py-2.5 text-left transition-colors hover:bg-secondary/60 ${
                                    !item.read_at ? 'bg-secondary/30' : ''
                                }`}
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-semibold text-foreground">
                                        {item.title}
                                    </span>
                                    {item.created_at && (
                                        <span className="shrink-0 text-[11px] text-muted-foreground tabular-nums">
                                            {item.created_at}
                                        </span>
                                    )}
                                </div>
                                <p className="line-clamp-2 text-xs text-muted-foreground">
                                    {item.message}
                                </p>
                            </button>
                        ))
                    )}
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
