import { Link, useForm } from '@inertiajs/react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppPhoneInput } from '@/components/app-phone-input';
import { AppSelect } from '@/components/app-select';
import { Button } from '@/components/ui/button';
import { index, update } from '@/routes/admin/customers';
import type { CustomerEditData } from './types';

export function CustomerProfileTab({
    customer,
}: {
    customer: CustomerEditData;
}) {
    const form = useForm({
        display_name: customer.display_name,
        phone: customer.phone,
        email: customer.email,
        status: customer.status,
    });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        form.put(update.url(customer.id), {
            preserveScroll: true,
        });
    }

    return (
        <form onSubmit={handleSubmit} className="grid gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <AppInput
                    label="Display Name"
                    name="display_name"
                    autoComplete="name"
                    value={form.data.display_name}
                    onChange={(e) =>
                        form.setData('display_name', e.target.value)
                    }
                    error={form.errors.display_name}
                    required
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
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.data.email}
                    onChange={(e) => form.setData('email', e.target.value)}
                    error={form.errors.email}
                />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-5">
                <Button type="button" variant="outline" asChild>
                    <Link href={index().url}>Cancel</Link>
                </Button>
                <AppButton type="submit" loading={form.processing}>
                    Save Changes
                </AppButton>
            </div>
        </form>
    );
}
