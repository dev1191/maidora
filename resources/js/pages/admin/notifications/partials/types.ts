export type NotificationRow = {
    id: string;
    type: string;
    data: Record<string, unknown>;
    read_at: string | null;
    created_at: string;
};

export function formatNotificationType(type: string): string {
    const shortName = type.split('\\').pop() ?? type;
    return shortName.replace(/([a-z])([A-Z])/g, '$1 $2');
}

export function getNotificationMessage(notification: NotificationRow): string {
    const { data } = notification;
    if (typeof data.message === 'string' && data.message.trim() !== '') {
        return data.message;
    }
    if (typeof data.body === 'string' && data.body.trim() !== '') {
        return data.body;
    }
    if (typeof data.title === 'string' && data.title.trim() !== '') {
        return data.title;
    }
    return formatNotificationType(notification.type);
}
