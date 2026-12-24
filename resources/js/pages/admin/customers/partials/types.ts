export type CustomerAddress = {
    id: number;
    label: string;
    address_text: string;
    latitude: number;
    longitude: number;
    zone_name: string | null;
    instructions: string | null;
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
    is_default: boolean;
};
