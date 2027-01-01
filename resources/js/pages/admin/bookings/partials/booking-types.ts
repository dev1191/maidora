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
    date_from: string;
    date_to: string;
};

export type BookingPricingSnapshot = {
    platform_fee?: number | string;
    tax_label?: string;
    tax_rate?: number | string;
    tax_rate_percent?: number | string;
    tax_mode?: string;
    coupon_code?: string | null;
    zone_adjustment?: number | string;
    policy_version?: string;
};

export type BookingItemDetail = {
    id: number;
    item_type: string;
    name: string;
    duration_minutes: number;
    quantity: number;
    total_price: number;
};

export type BookingStatusHistoryEntry = {
    id: number;
    from_status: string | null;
    to_status: string;
    actor_type: string;
    actor_id: number | null;
    reason_code: string | null;
    created_at: string;
};

export type BookingReviewDetail = {
    id: number;
    rating: number;
    comment: string | null;
    tags: string[];
    is_published?: boolean;
    created_at: string | null;
};

export type BookingDetail = {
    id: number;
    booking_number: string;
    booking_type: string;
    status: string;
    payment_status: string;
    duration_minutes: number;
    scheduled_start_at: string | null;
    scheduled_end_at: string | null;
    currency: string;
    subtotal: number;
    addon_total: number;
    discount_total: number;
    tax_total: number;
    total_amount: number;
    pricing_snapshot: BookingPricingSnapshot;
    address_snapshot: {
        label?: string;
        address_text?: string;
        instructions?: string | null;
    };
    cancellation_reason_code: string | null;
    cancelled_at: string | null;
    customer: {
        id: number | null;
        name: string;
        phone: string | null;
        avatar: string | null;
    };
    zone: { name: string | null; code: string | null; timezone: string | null };
    items: BookingItemDetail[];
    status_history: BookingStatusHistoryEntry[];
    active_assignment: {
        id: number;
        status: string;
        assignment_type: string;
        offer_round: number;
        assigned_at: string | null;
        override_reason: string | null;
        worker: {
            id: number;
            worker_code: string;
            display_name: string;
            rating_average: number;
            avatar: string | null;
        } | null;
    } | null;
    execution: {
        arrival_at: string | null;
        start_at: string | null;
        finish_at: string | null;
        arrival_verification_method: string | null;
    } | null;
    customer_review: BookingReviewDetail | null;
    worker_review: BookingReviewDetail | null;
    created_at: string | null;
};

const NON_CANCELLABLE_STATUSES = [
    'completed',
    'cancelled',
    'failed',
    'in_progress',
    'disputed',
];

export const CANCELLATION_REASON_OPTIONS = [
    { value: 'ops_cancelled', label: 'Operations cancelled' },
    { value: 'customer_requested', label: 'Customer requested' },
    { value: 'changed_plans', label: 'Customer changed plans' },
    { value: 'no_worker_available', label: 'No worker available' },
    { value: 'worker_unavailable', label: 'Worker unavailable' },
    { value: 'duplicate_booking', label: 'Duplicate booking' },
    { value: 'incorrect_booking_details', label: 'Incorrect booking details' },
    { value: 'payment_issue', label: 'Payment issue' },
];

export function isBookingCancellable(status: string): boolean {
    return !NON_CANCELLABLE_STATUSES.includes(status);
}

export function formatBookingMoney(currency: string, amount: number): string {
    return `${currency} ${amount.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

export function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
        return '?';
    }
    if (parts.length === 1) {
        return parts[0].slice(0, 2).toUpperCase();
    }
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function humanizeLabel(value: string): string {
    if (value.toLowerCase() === 'gps') {
        return 'GPS';
    }
    if (value.toLowerCase() === 'otp') {
        return 'OTP';
    }
    return value
        .replaceAll('_', ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function formatDisplayDateTime(value: string | null): string {
    if (!value) {
        return '—';
    }
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
        return value;
    }
    return parsed.toLocaleString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}
