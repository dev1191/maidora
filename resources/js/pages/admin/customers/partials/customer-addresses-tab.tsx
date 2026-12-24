import { Pencil, Plus } from 'lucide-react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AddressDialog } from './address-dialog';
import { AddressFormFields } from './address-form-fields';
import type {
    AddressFormData,
    CustomerAddress,
    CustomerEditData,
} from './types';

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

export function CustomerAddressesTab({
    customer,
}: {
    customer: CustomerEditData;
}) {
    const [createDialogOpen, setCreateDialogOpen] = useState(false);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState<CustomerAddress | null>(
        null,
    );

    return (
        <div className="grid gap-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="grid gap-1">
                    <h2 className="text-base font-semibold text-foreground">
                        Saved Addresses
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Update existing addresses or add a new service address.
                    </p>
                </div>
                <AppButton
                    type="button"
                    icon={<Plus className="size-4" />}
                    onClick={() => {
                        setEditingAddress(null);
                        setCreateDialogOpen(true);
                    }}
                >
                    Add address
                </AppButton>
            </div>

            {customer.addresses.length === 0 && (
                <div
                    className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] bg-muted/50 px-4 py-4"
                >
                    <div className="grid gap-0.5">
                        <p className="text-sm font-medium text-foreground">
                            No saved addresses.
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Add a service address for this customer.
                        </p>
                    </div>
                    <AppButton
                        type="button"
                        icon={<Plus className="size-4" />}
                        onClick={() => {
                            setEditingAddress(null);
                            setCreateDialogOpen(true);
                        }}
                    >
                        Add address
                    </AppButton>
                </div>
            )}

            {customer.addresses.length > 0 && (
                <ul className="divide-y divide-border">
                    {customer.addresses.map((address) => (
                        <li
                            key={address.id}
                            className="py-4 first:pt-0 last:pb-0"
                        >
                            <div
                                className="flex items-start justify-between gap-4"
                            >
                                <div className="grid min-w-0 gap-1.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="truncate text-sm font-medium text-foreground">
                                            {address.label}
                                        </span>
                                        {address.is_default && (
                                            <Badge
                                                variant="secondary"
                                                className="rounded-full font-normal"
                                            >
                                                Default
                                            </Badge>
                                        )}
                                    </div>
                                    <p className="break-words text-sm text-muted-foreground">
                                        {address.address_text}
                                    </p>
                                    {(address.zone_name ||
                                        address.instructions) && (
                                        <dl className="grid gap-0.5 text-xs text-muted-foreground">
                                            {address.zone_name && (
                                                <div className="flex gap-1">
                                                    <dt className="font-medium text-foreground/80">
                                                        Zone
                                                    </dt>
                                                    <dd>
                                                        {
                                                            address.zone_name
                                                        }
                                                    </dd>
                                                </div>
                                            )}
                                            {address.instructions && (
                                                <div className="flex gap-1">
                                                    <dt className="shrink-0 font-medium text-foreground/80">
                                                        Note
                                                    </dt>
                                                    <dd className="break-words">
                                                        {
                                                            address.instructions
                                                        }
                                                    </dd>
                                                </div>
                                            )}
                                        </dl>
                                    )}
                                </div>
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    className="relative shrink-0 before:absolute before:-inset-1.5 before:content-[''] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 active:translate-y-px disabled:pointer-events-none disabled:opacity-50"
                                    onClick={() => {
                                        setEditingAddress(address);
                                        setEditDialogOpen(true);
                                    }}
                                    aria-label={`Edit ${address.label}`}
                                >
                                    <Pencil className="size-3.5" />
                                    Edit
                                </Button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <AddressDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                customerId={customer.id}
                mode="create"
            />

            <AddressDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                customerId={customer.id}
                mode="edit"
                address={editingAddress}
            />
        </div>
    );
}
