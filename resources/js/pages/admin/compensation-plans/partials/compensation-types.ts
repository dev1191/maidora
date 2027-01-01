export type PlanRow = {
    id: number;
    code: string;
    name: string;
    description?: string | null;
    pay_model: string;
    currency: string;
    hourly_rate_minor: number;
    per_booking_flat_minor: number;
    per_booking_percent_bps: number;
    per_shift_flat_minor: number;
    active: boolean;
    tier_rank?: number;
    min_bookings_30d?: number | null;
    min_rating?: number | null;
    assignments_count: number;
};

export type AssignmentRow = {
    id: number;
    worker_profile_id: number;
    compensation_plan_id: number;
    worker_name: string;
    worker_code: string | null;
    plan_name: string | null;
    plan_code: string | null;
    pay_model: string | null;
    effective_from: string;
    effective_to: string | null;
    notes: string | null;
};

export type WorkerOption = {
    id: number;
    display_name: string;
    worker_code: string;
};

export function formatMinor(minor: number, currency: string): string {
    return `${currency} ${(minor / 100).toFixed(2)}`;
}

export function formatBps(bps: number): string {
    return `${(bps / 100).toFixed(bps % 100 === 0 ? 0 : 2)}%`;
}

export const PAY_MODEL_GUIDES = [
    {
        key: 'hourly',
        title: 'Hourly',
        badge: 'Shift-based',
        when: 'Approved shift attendance (auto-approved on clean check-out)',
        formula: 'eligible_minutes × hourly_rate ÷ 60',
        example: '8 hr shift (480 min) at ₹60/hr = ₹480.00. Bookings pay ₹0.',
    },
    {
        key: 'per_shift',
        title: 'Per Shift',
        badge: 'Shift-based',
        when: 'Approved shift attendance',
        formula: 'per_shift_flat',
        example: '1 approved shift with ₹300 flat = ₹300.00. Bookings pay ₹0.',
    },
    {
        key: 'per_booking',
        title: 'Per Booking',
        badge: 'Job-based',
        when: 'Immediately when a booking is marked Completed',
        formula: 'per_booking_flat + (booking_total × percent_bps ÷ 10,000)',
        example:
            '₹10 flat + 10% (1000 bps) of ₹103.95 = ₹20.40. Shifts pay ₹0.',
    },
    {
        key: 'hybrid',
        title: 'Hybrid',
        badge: 'Recommended',
        when: 'Shift base on approved shift + bonus on each completed booking',
        formula:
            '(per_shift_flat + hourly) + (per_booking_flat + % of booking)',
        example:
            'Shift (₹30 flat + 0 min) + Booking #16 (₹10 + 10% of ₹103.95) = ₹50.40.',
    },
] as const;
