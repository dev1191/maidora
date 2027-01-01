import { LogIn, LogOut, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export type ShiftStatsData = {
    total_workers: number;
    checked_in_today: number;
    checked_out_today: number;
};

export function ShiftStats({ stats }: { stats: ShiftStatsData }) {
    const cards = [
        {
            title: 'Total workers',
            value: stats.total_workers,
            icon: Users,
        },
        {
            title: 'Checked in today',
            value: stats.checked_in_today,
            icon: LogIn,
        },
        {
            title: 'Checked out today',
            value: stats.checked_out_today,
            icon: LogOut,
        },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-3">
            {cards.map((card) => (
                <Card key={card.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            {card.title}
                        </CardTitle>
                        <card.icon className="size-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold tabular-nums">
                            {card.value}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
