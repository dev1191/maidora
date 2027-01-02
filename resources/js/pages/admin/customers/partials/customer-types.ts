export type HomeProfile = {
    home_size?: string | null;
    rooms?: number | null;
    people?: number | null;
    bathrooms?: number | null;
    balconies?: number | null;
    pets?: boolean | null;
    notes?: string | null;
};

export type CustomerAddress = {
    id: number;
    label: string;
    address_text: string;
    latitude: number;
    longitude: number;
    zone_name: string | null;
    instructions: string | null;
    home_preferences: Record<string, boolean> | null;
    home_profile: HomeProfile | null;
    is_default: boolean;
};

export type CustomerReviewItem = {
    id: number;
    rating: number;
    comment: string | null;
    tags: string[];
    worker_name: string;
    booking_number: string | null;
    created_at: string | null;
};

export type FavoriteWorkerItem = {
    id: number;
    worker_code: string;
    display_name: string;
    avatar: string | null;
    rating_average: number;
    status: string;
    reviews: CustomerReviewItem[];
};

export type CustomerDetail = {
    id: number;
    user_id: number;
    display_name: string;
    phone: string | null;
    email: string | null;
    avatar: string | null;
    status: string;
    rating_average: number;
    rating_count: number;
    bookings_count: number;
    service_packs_count: number;
    created_at: string | null;
    addresses: CustomerAddress[];
    reviews: CustomerReviewItem[];
    favorite_workers: FavoriteWorkerItem[];
};

export function getHomeProfileEntries(
    profile: HomeProfile | null,
): Array<{ label: string; value: string }> {
    if (!profile) {
        return [];
    }

    const entries: Array<{ label: string; value: string | null }> = [
        { label: 'Size', value: profile.home_size ?? null },
        {
            label: 'Rooms',
            value: profile.rooms != null ? String(profile.rooms) : null,
        },
        {
            label: 'People',
            value: profile.people != null ? String(profile.people) : null,
        },
        {
            label: 'Bathrooms',
            value: profile.bathrooms != null ? String(profile.bathrooms) : null,
        },
        {
            label: 'Balconies',
            value: profile.balconies != null ? String(profile.balconies) : null,
        },
        {
            label: 'Pets',
            value: profile.pets != null ? (profile.pets ? 'Yes' : 'No') : null,
        },
    ];

    return entries.filter(
        (entry): entry is { label: string; value: string } =>
            entry.value !== null,
    );
}
