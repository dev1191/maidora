import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Props = {
    stats: {
        searching: number;
        failed: number;
        in_flight: number;
        online_workers: number;
    };
};

export function DispatchStats({ stats }: Props) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        Searching
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-2xl font-semibold tabular-nums">
                    {stats.searching}
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        Failed Dispatch
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-2xl font-semibold tabular-nums">
                    {stats.failed}
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        In Flight
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-2xl font-semibold tabular-nums">
                    {stats.in_flight}
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        Online Workers
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-2xl font-semibold tabular-nums">
                    {stats.online_workers}
                </CardContent>
            </Card>
        </div>
    );
}
