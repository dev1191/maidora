import { useForm } from '@inertiajs/react';
import { useEffect } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { AppInput } from '@/components/app-input';
import { AppPhoneInput } from '@/components/app-phone-input';
import { AppSelect } from '@/components/app-select';
import { Button } from '@/components/ui/button';
import { update } from '@/routes/admin/customers';
import type { CustomerRow } from './types';

export function EditCustomerDrawer({
    customer,
    onClose,
}: {
    customer: CustomerRow | null;
    onClose: () => void;
}) {
    const form = useForm({
        display_name: '',
        phone: '',
        email: '',
        status: 'active',
    });

    useEffect(() => {
        if (customer) {
            form.setData({
                display_name: customer.display_name,
                phone: customer.phone ?? '',
                email: customer.email ?? '',
                status: customer.status,
            });
            form.clearErrors();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [customer]);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!customer) {
            return;
        }

        form.put(update.url(customer.id), {
            preserveScroll: true,
            onSuccess: onClose,
        });
    }

    return (
        <AppDrawer
            open={customer !== null}
            onOpenChange={(open) => {
                if (!open) {
                    onClose();
                }
            }}
            title="Edit Customer"
            description="Update customer contact details and account status."
            footer={
                <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <AppButton
                        type="submit"
                        form="edit-customer-form"
                        disabled={form.processing}
                    >
                        Save Changes
                    </AppButton>
                </div>
            }
        >
            <form
                id="edit-customer-form"
                onSubmit={handleSubmit}
                className="grid gap-4"
            >
                <AppInput
                    label="Display Name"
                    value={form.data.display_name}
                    onChange={(e) =>
                        form.setData('display_name', e.target.value)
                    }
                    error={form.errors.display_name}
                    required
                />
                <AppPhoneInput
                    id="customer_phone"
                    label="Phone"
                    value={form.data.phone}
                    onChange={(val) => form.setData('phone', val)}
                    error={form.errors.phone}
                    required
                />
                <AppInput
                    label="Email"
                    type="email"
                    value={form.data.email}
                    onChange={(e) => form.setData('email', e.target.value)}
                    error={form.errors.email}
                />
                <AppSelect
                    label="Status"
                    value={form.data.status}
                    onValueChange={(val) => form.setData('status', val)}
                    error={form.errors.status}
                    options={[
                        { label: 'Active', value: 'active' },
                        { label: 'Blocked', value: 'blocked' },
                    ]}
                />
            </form>
        </AppDrawer>
    );
}
