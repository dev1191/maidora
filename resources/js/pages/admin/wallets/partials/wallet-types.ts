export type WalletRow = {
    id: number;
    customer_id: number;
    customer_name: string;
    customer_phone: string | null;
    currency: string;
    balance: number;
    is_frozen: boolean;
    frozen_reason: string | null;
};

export type WalletTransactionRow = {
    id: number;
    customer_name: string;
    direction: string;
    amount: number;
    balance_after: number;
    description: string;
    created_at: string | null;
};
