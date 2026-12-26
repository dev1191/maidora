export type BookingRow = {
    id: number;
    booking_number: string;
    customer_name: string;
    customer_phone: string | null;
    zone_name: string | null;
    booking_type: string;
    status: string;
    payment_status: string;
    total_amount: number;
    currency: string;
    scheduled_start_at: string | null;
    created_at: string | null;
};

export type BookingFilters = {
    search: string;
    status: string;
    booking_type: string;
    zone_id: string;
    date_from?: string;
    date_to?: string;
};
