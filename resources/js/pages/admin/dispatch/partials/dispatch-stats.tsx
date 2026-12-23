import { Card, CardContent } from '@/components/ui/card';

type Props = {
    stats: {
        searching: number;
        failed: number;
        in_flight: number;
        online_workers: number;
    };
};

export function DispatchStats({ stats }: Props) {
    const figures = [
        { label: 'Searching', value: stats.searching },
        { label: 'Failed Dispatch', value: stats.failed },
        { label: 'In Flight', value: stats.in_flight },
        { label: 'Online Workers', value: stats.online_workers },
    ];

    return (
        <Card>
            <CardContent className="grid grid-cols-2 gap-0 px-0 py-0 lg:grid-cols-4">
                {figures.map((figure, index) => (
                    <div
                        key={figure.label}
                        className={[
                            'border-border px-5 py-4',
                            index > 0 ? 'border-l' : '',
                            index >= 2 ? 'border-t lg:border-t-0' : '',
                        ]
                            .filter(Boolean)
                            .join(' ')}
                    >
                        <p className="text-sm text-muted-foreground">
                            {figure.label}
                        </p>
                        <p className="mt-1 text-2xl font-semibold tabular-nums">
                            {figure.value}
                        </p>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
