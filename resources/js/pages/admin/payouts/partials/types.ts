export type PayoutRow = {
    id: number;
    payout_number: string;
    period_code: string | null;
    worker_name: string;
    worker_code: string | null;
    method: string | null;
    masked_account: string | null;
    account_verified: boolean;
    currency: string;
    gross_minor: number;
    deduction_minor: number;
    net_minor: number;
    status: string;
    failure_reason: string | null;
    external_reference: string | null;
};

export type AccountRow = {
    id: number;
    worker_name: string;
    method: string;
    provider_code: string | null;
    account_label: string;
    masked_identifier: string;
    holder_name: string;
    verification_status: string;
};
