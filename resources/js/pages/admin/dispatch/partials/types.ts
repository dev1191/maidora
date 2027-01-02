export type DispatchBooking = {
    id: number;
    booking_number: string;
    booking_type: string;
    status: string;
    zone_id: number;
    zone_name: string | null;
    customer_name: string;
    customer_phone: string | null;
    scheduled_start_at: string | null;
    created_at: string | null;
    duration_minutes: number;
    total_amount: number;
    currency: string;
    items_summary: string;
    assigned_worker: {
        id: number;
        worker_code: string;
        display_name: string;
        rating_average: number;
    } | null;
    assignment_status: string | null;
    offer_round: number | null;
    offer_expires_at: string | null;
};

export type OnlineWorker = {
    id: number;
    worker_code: string;
    display_name: string;
    phone?: string | null;
    avatar_url?: string | null;
    availability_status: string;
    rating_average: number;
    home_zone_name: string | null;
    current_latitude: number | null;
    current_longitude: number | null;
    location_updated_at: string | null;
    is_stale?: boolean;
};

export type RankedCandidate = {
    id: number;
    worker_code: string;
    display_name: string;
    phone?: string | null;
    avatar_url?: string | null;
    availability_status: string;
    rating_average: number;
    distance_meters: number;
    score: number;
};
