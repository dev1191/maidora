import { useForm } from '@inertiajs/react';
import { useEffect, useMemo } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDialog } from '@/components/app-dialog';
import { AppMap } from '@/components/app-map';
import { Button } from '@/components/ui/button';
import {
    store as storeAddress,
    update as updateAddress,
} from '@/routes/admin/customers/addresses';
import { AddressFormFields } from './address-form-fields';
import type { AddressFormData, CustomerAddress } from './types';

const DEFAULT_LAT = 28.63256;
const DEFAULT_LNG = 77.045744;

const EMPTY_ADDRESS: AddressFormData = {
    label: '',
    address_text: '',
    latitude: String(DEFAULT_LAT),
    longitude: String(DEFAULT_LNG),
    instructions: '',
    home_profile: {
        home_size: '',
        rooms: '',
        people: '',
        bathrooms: '',
        balconies: '',
        pets: false,
        notes: '',
    },
    home_preferences: {},
    is_default: false,
};

function addressToFormData(address: CustomerAddress): AddressFormData {
    const profile = address.home_profile ?? {};

    return {
        label: address.label,
        address_text: address.address_text,
        latitude: String(address.latitude),
        longitude: String(address.longitude),
        instructions: address.instructions ?? '',
        home_profile: {
            home_size: profile.home_size ?? '',
            rooms: profile.rooms != null ? String(profile.rooms) : '',
            people: profile.people != null ? String(profile.people) : '',
            bathrooms:
                profile.bathrooms != null ? String(profile.bathrooms) : '',
            balconies:
                profile.balconies != null ? String(profile.balconies) : '',
            pets: Boolean(profile.pets),
            notes: profile.notes ?? '',
        },
        home_preferences: address.home_preferences ?? {},
        is_default: address.is_default,
    };
}

export function AddressDialog({
    open,
    onOpenChange,
    customerId,
    mode = 'create',
    address,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    customerId: number;
    mode?: 'create' | 'edit';
    address?: CustomerAddress | null;
}) {
    const initialData = useMemo(() => {
        if (mode === 'edit' && address) {
            return addressToFormData(address);
        }
        return EMPTY_ADDRESS;
    }, [mode, address]);

    const form = useForm<AddressFormData>(initialData);

    useEffect(() => {
        if (open) {
            form.setData(initialData);
            form.clearErrors();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, initialData]);

    const parsedLat = Number.parseFloat(form.data.latitude);
    const parsedLng = Number.parseFloat(form.data.longitude);
    const mapLat = Number.isFinite(parsedLat) ? parsedLat : DEFAULT_LAT;
    const mapLng = Number.isFinite(parsedLng) ? parsedLng : DEFAULT_LNG;

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (mode === 'create') {
            form.post(storeAddress.url(customerId), {
                preserveScroll: true,
                onSuccess: () => onOpenChange(false),
            });
        } else if (address) {
            form.patch(
                updateAddress.url({
                    customer: customerId,
                    address: address.id,
                }),
                {
                    preserveScroll: true,
                    onSuccess: () => onOpenChange(false),
                },
            );
        }
    }

    return (
        <AppDialog
            open={open}
            onOpenChange={onOpenChange}
            title={mode === 'create' ? 'Add Address' : 'Edit Address'}
            description={
                mode === 'create'
                    ? 'Add a new service address. Drag the pin or click the map to set coordinates.'
                    : "Update the customer's service address. Drag the pin or click the map to update coordinates."
            }
            className="sm:max-w-4xl"
        >
            <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
                <div className="grid gap-4">
                    <AddressFormFields
                        idPrefix={`${mode}-address`}
                        data={form.data}
                        errors={form.errors}
                        onFieldChange={(patch) =>
                            form.setData({ ...form.data, ...patch })
                        }
                    />
                    <div className="flex justify-end gap-2 pt-2">
                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <AppButton
                            type="submit"
                            size="sm"
                            loading={form.processing}
                        >
                            Save Address
                        </AppButton>
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <AppMap
                        latitude={mapLat}
                        longitude={mapLng}
                        label={form.data.label || 'Service address'}
                        draggable
                        heightClassName="h-80 md:h-full min-h-72"
                        onChange={({ latitude, longitude }) =>
                            form.setData({
                                ...form.data,
                                latitude: String(latitude),
                                longitude: String(longitude),
                            })
                        }
                    />
                </div>
            </form>
        </AppDialog>
    );
}
