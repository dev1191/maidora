import { AppButton } from '@/components/app-button';
import {
    AppDataTable,
    type AppDataTableColumnDef,
} from '@/components/app-datatable';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import {
    formatNotificationType,
    getNotificationMessage,
    type NotificationRow,
} from './types';

export function NotificationTable({
    notifications,
    markingId,
    onMarkRead,
}: {
    notifications: PaginatedResponse<NotificationRow>;
    markingId: string | null;
    onMarkRead: (id: string) => void;
}) {
    const columns: AppDataTableColumnDef<NotificationRow>[] = [
        {
            id: 'message',
            header: 'Message',
            cell: ({ row }) => {
                const notification = row.original;
                return (
                    <div className="flex items-center gap-2.5">
                        <span
                            className={`size-2 shrink-0 rounded-full ${
                                notification.read_at
                                    ? 'bg-muted-foreground/30'
                                    : 'bg-primary'
                            }`}
                        />
                        <span
                            className={`truncate text-sm ${
                                notification.read_at
                                    ? 'text-muted-foreground'
                                    : 'font-medium text-foreground'
                            }`}
                        >
                            {getNotificationMessage(notification)}
                        </span>
                    </div>
                );
            },
        },
        {
            accessorKey: 'type',
            header: 'Type',
            cell: ({ row }) => (
                <span className="truncate text-xs text-muted-foreground">
                    {formatNotificationType(row.original.type)}
                </span>
            ),
        },
        {
            accessorKey: 'read_at',
            header: 'Status',
            cell: ({ row }) =>
                row.original.read_at ? (
                    <Badge variant="secondary">Read</Badge>
                ) : (
                    <Badge>Unread</Badge>
                ),
        },
        {
            accessorKey: 'created_at',
            header: 'Date',
            cell: ({ row }) => (
                <span className="text-xs text-muted-foreground tabular-nums">
                    {row.original.created_at}
                </span>
            ),
        },
        {
            id: 'actions',
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const notification = row.original;
                if (notification.read_at) {
                    return null;
                }
                return (
                    <div className="flex justify-end">
                        <AppButton
                            type="button"
                            size="sm"
                            variant="ghost"
                            loading={markingId === notification.id}
                            onClick={() => onMarkRead(notification.id)}
                        >
                            Mark read
                        </AppButton>
                    </div>
                );
            },
        },
    ];

    return (
        <AppDataTable
            columns={columns}
            data={notifications.data}
            paginated={notifications}
            searchKey="type"
            searchPlaceholder="Search notifications..."
            emptyMessage="No notifications yet."
        />
    );
}
