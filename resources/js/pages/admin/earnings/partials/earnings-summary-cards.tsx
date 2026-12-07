import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Props = {
    summary: {
        gross_minor: number;
        reversal_minor: number;
        net_minor: number;
        paid_minor: number;
    };
    formatMinor: (minor: number, currency: string) => string;
};

export function EarningsSummaryCards({ summary, formatMinor }: Props) {
    const cards = [
        {
            title: 'Gross Earnings',
            value: formatMinor(summary.gross_minor, 'INR'),
        },
        {
            title: 'Reversals / Deductions',
            value: formatMinor(summary.reversal_minor, 'INR'),
        },
        { title: 'Net Payable', value: formatMinor(summary.net_minor, 'INR') },
        { title: 'Paid Out', value: formatMinor(summary.paid_minor, 'INR') },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
                <Card key={card.title}>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            {card.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{card.value}</div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
