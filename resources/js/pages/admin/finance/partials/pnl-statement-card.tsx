import { Receipt } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { fmtMoney, type PnlSummary } from './pnl-types';

type LineItem = {
    label: string;
    value: number;
    negative?: boolean;
    bold?: boolean;
    highlight?: 'profit' | 'neutral';
};

export function PnlStatementCard({
    summary,
    currency,
    loading = false,
}: {
    summary: PnlSummary;
    currency: string;
    loading?: boolean;
}) {
    const rows: LineItem[] = [
        { label: 'Bookings Revenue', value: summary.bookings_revenue },
        { label: 'Service Packs Revenue', value: summary.packs_revenue },
        {
            label: 'Gross Collected (GMV)',
            value: summary.gross_collected,
            bold: true,
        },
        {
            label: 'Tax Collected (Pass-thru)',
            value: summary.tax_collected,
            negative: true,
        },
        {
            label: 'Refunds Issued',
            value: summary.refunds_total,
            negative: true,
        },
        {
            label: 'Net Revenue',
            value: summary.net_revenue,
            bold: true,
            highlight: 'neutral',
        },
        {
            label: 'Worker Shift Earnings',
            value: summary.worker_shift_cost,
            negative: true,
        },
        {
            label: 'Worker Booking Bonuses',
            value: summary.worker_booking_cost,
            negative: true,
        },
        {
            label: 'Coupon Discounts',
            value: summary.discounts_total,
            negative: true,
        },
        {
            label: 'Referral Rewards',
            value: summary.referral_cost,
            negative: true,
        },
        {
            label: 'Total Costs',
            value: summary.total_cost,
            negative: true,
            bold: true,
        },
        {
            label: 'Net Profit / (Loss)',
            value: summary.net_profit,
            bold: true,
            highlight: 'profit',
        },
    ];

    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                    <Receipt className="size-4 text-muted-foreground" />
                    Finance Report Statement
                </CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-border">
                {loading
                    ? Array.from({ length: 12 }).map((_, idx) => (
                          <div
                              key={idx}
                              className="flex items-center justify-between py-2.5"
                          >
                              <Skeleton className="h-3.5 w-36" />
                              <Skeleton className="h-3.5 w-20" />
                          </div>
                      ))
                    : rows.map((row) => {
                          const isProfit = row.highlight === 'profit';
                          const profitColor =
                              row.value >= 0
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-destructive';

                          return (
                              <div
                                  key={row.label}
                                  className={`flex items-center justify-between py-2.5 text-sm ${
                                      row.bold
                                          ? 'font-semibold text-foreground'
                                          : 'text-muted-foreground'
                                  } ${isProfit ? 'pt-3 text-base' : ''}`}
                              >
                                  <span>{row.label}</span>
                                  <span
                                      className={`tabular-nums ${
                                          isProfit
                                              ? profitColor
                                              : row.negative
                                                ? 'text-destructive'
                                                : ''
                                      }`}
                                  >
                                      {row.negative && row.value > 0 ? '-' : ''}
                                      {fmtMoney(currency, row.value)}
                                  </span>
                              </div>
                          );
                      })}
            </CardContent>
        </Card>
    );
}
