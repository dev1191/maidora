export type CustomerRow = {
    id: number;
    user_id: number;
    display_name: string;
    avatar: string | null;
    phone: string | null;
    email: string | null;
    status: string;
    addresses_count: number;
    created_at: string | null;
    created_at_formatted: string | null;
};
