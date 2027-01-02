export type HomeProfile = {
    home_size?: string | null;
    rooms?: number | string | null;
    people?: number | string | null;
    bathrooms?: number | string | null;
    balconies?: number | string | null;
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
    home_profile: HomeProfile | null;
    home_preferences: Record<string, boolean> | null;
    is_default: boolean;
};

export type CustomerRow = {
    id: number;
    user_id: number;
    display_name: string;
    avatar: string | null;
    phone: string | null;
    email: string | null;
    status: string;
    addresses_count: number;
    bookings_count?: number;
    addresses: CustomerAddress[];
    created_at: string | null;
    created_at_formatted: string | null;
};

export type CustomerEditData = {
    id: number;
    user_id: number;
    display_name: string;
    phone: string;
    email: string;
    status: string;
    addresses: CustomerAddress[];
};

export type AddressFormData = {
    label: string;
    address_text: string;
    latitude: string;
    longitude: string;
    instructions: string;
    home_profile: {
        home_size: string;
        rooms: string;
        people: string;
        bathrooms: string;
        balconies: string;
        pets: boolean;
        notes: string;
    };
    home_preferences: Record<string, boolean>;
    is_default: boolean;
};
