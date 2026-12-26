export type StatementRow = {
    id: number;
    worker_name: string;
    worker_code: string | null;
    earning_date: string;
    currency: string;
    gross_minor: number;
    reversal_minor: number;
    net_minor: number;
    available_minor: number;
    reserved_minor: number;
    paid_minor: number;
    entries_count: number;
};

export type EntryRow = {
    id: number;
    worker_name: string;
    source_type: string;
    source_id: number;
    direction: string;
    amount_minor: number;
    currency: string;
    status: string;
    notes: string | null;
    earned_at: string;
};

export function formatMinor(minor: number, currency: string): string {
    return `${currency} ${(minor / 100).toFixed(2)}`;
}
