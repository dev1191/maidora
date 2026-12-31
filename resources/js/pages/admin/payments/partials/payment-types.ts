export type PaymentRow = {
    id: number;
    payment_reference: string;
    booking_id: number | null;
    booking_number: string | null;
    booking_status: string | null;
    service_pack_name?: string | null;
    customer_name: string;
    customer_phone: string | null;
    payment_method: string;
    provider: string;
    amount: number;
    refunded_amount: number;
    currency: string;
    status: string;
    paid_at: string | null;
    created_at: string | null;
};

export type PaymentTab = 'bookings' | 'servicepacks';

export const PAYMENT_TABS: { value: PaymentTab; label: string }[] = [
    { value: 'bookings', label: 'Bookings' },
    { value: 'servicepacks', label: 'Service Packs' },
];

export const PAYMENT_STATUSES: { value: string; label: string }[] = [
    { value: 'all', label: 'All statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'paid', label: 'Paid' },
    { value: 'partially_refunded', label: 'Partially refunded' },
    { value: 'refunded', label: 'Refunded' },
    { value: 'failed', label: 'Failed' },
];
