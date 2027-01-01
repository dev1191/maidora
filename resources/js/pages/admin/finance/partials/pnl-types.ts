export type PnlSummary = {
    bookings_revenue: number;
    packs_revenue: number;
    gross_collected: number;
    tax_collected: number;
    refunds_total: number;
    net_revenue: number;
    worker_shift_cost: number;
    worker_booking_cost: number;
    discounts_total: number;
    referral_cost: number;
    total_cost: number;
    net_profit: number;
    margin_percent: number;
    gross_collected_formatted: string;
    net_revenue_formatted: string;
    total_cost_formatted: string;
    net_profit_formatted: string;
};

export type PnlComparison = {
    net_revenue_change_pct: number | null;
    total_cost_change_pct: number | null;
    net_profit_change_pct: number | null;
    prev_from: string;
    prev_to: string;
};

export type PnlDailyPoint = {
    date: string;
    label: string;
    revenue: number;
    cost: number;
    profit: number;
};

export type PnlZoneRow = {
    zone_id: number;
    zone_name: string;
    revenue: number;
    worker_cost: number;
    profit: number;
    margin_percent: number;
};

export type PnlReport = {
    summary: PnlSummary;
    comparison: PnlComparison;
    daily_series: PnlDailyPoint[];
    breakdown_by_zone: PnlZoneRow[];
    currency: string;
};

export function fmtMoney(currency: string, amount: number): string {
    try {
        return new Intl.NumberFormat(undefined, {
            style: 'currency',
            currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount);
    } catch {
        return `${currency} ${amount.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;
    }
}
