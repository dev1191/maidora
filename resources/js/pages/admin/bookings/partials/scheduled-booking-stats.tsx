import { Calendar, CalendarCheck2, Clock, UserX } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from 'react-i18next';

type Props = {
    stats: {
        total: number;
        today: number;
        confirmed: number;
        unassigned: number;
    };
};

export function ScheduledBookingStats({ stats }: Props) {
    const { t } = useTranslation('admin');
    const cards = [
        {
            title: t('bookings.scheduled_stats.total'),
            value: stats.total,
            icon: Calendar,
        },
        {
            title: t('bookings.scheduled_stats.today'),
            value: stats.today,
            icon: Clock,
        },
        {
            title: t('bookings.scheduled_stats.confirmed'),
            value: stats.confirmed,
            icon: CalendarCheck2,
        },
        {
            title: t('bookings.scheduled_stats.unassigned'),
            value: stats.unassigned,
            icon: UserX,
        },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
                <Card key={card.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            {card.title}
                        </CardTitle>
                        <card.icon className="size-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{card.value}</div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
