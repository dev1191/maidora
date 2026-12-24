import { useForm } from '@inertiajs/react';
import { useEffect, useMemo } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDialog } from '@/components/app-dialog';
import { Button } from '@/components/ui/button';
import {
    store as storeAddress,
    update as updateAddress,
} from '@/routes/admin/customers/addresses';
import { AddressFormFields } from './address-form-fields';
import type {
    AddressFormData,
    CustomerAddress,
} from './types';

const EMPTY_ADDRESS: AddressFormData = {
    label: '',
    address_text: '',
    latitude: '',
    longitude: '',
    instructions: '',
    is_default: false,
};

function addressToFormData(address: CustomerAddress): AddressFormData {
    return {
        label: address.label,
        address_text: address.address_text,
        latitude: String(address.latitude),
        longitude: String(address.longitude),
        instructions: address.instructions ?? '',
        is_default: address.is_default,
    };
}

/**
 * Reusable dialog for creating or editing a customer address.
 * Wraps AddressFormFields inside AppDialog and posts/patches
 * to the admin addresses routes on submit.
 */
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

    // Refresh form data whenever the dialog opens so edits always
    // start from the latest address snapshot.
    useEffect(() => {
        if (open) {
            form.setData(initialData);
            form.clearErrors();
        }
    }, [open, initialData]);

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
                }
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
                    ? 'Add a new service address for this customer.'
                    : 'Update the customer&apos;s service address.'
            }
        >
            <form onSubmit={handleSubmit} className="grid gap-4">
                <AddressFormFields
                    idPrefix={`${mode}-address`}
                    data={form.data}
                    errors={form.errors}
                    onFieldChange={(patch) =>
                        form.setData({ ...form.data, ...patch })
                    }
                />
                <div className="flex justify-end gap-2">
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
                        className="h-8"
                        loading={form.processing}
                    >
                        Save Address
                    </AppButton>
                </div>
            </form>
        </AppDialog>
    );
}
