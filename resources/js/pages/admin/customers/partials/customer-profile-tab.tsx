import { Link, useForm } from '@inertiajs/react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppPhoneInput } from '@/components/app-phone-input';
import { AppSelect } from '@/components/app-select';
import { AppUploader } from '@/components/app-uploader';
import { Button } from '@/components/ui/button';
import { index, update } from '@/routes/admin/customers';
import type { CustomerEditData } from './types';

export function CustomerProfileTab({
    customer,
}: {
    customer: CustomerEditData;
}) {
    const existingAvatar =
        (customer as { avatar?: string | null }).avatar ?? null;

    const form = useForm<{
        _method: string;
        display_name: string;
        phone: string;
        email: string;
        status: string;
        avatar: File | null;
    }>({
        _method: 'PUT',
        display_name: customer.display_name,
        phone: customer.phone,
        email: customer.email,
        status: customer.status,
        avatar: null,
    });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        form.post(update.url(customer.id), {
            forceFormData: true,
            preserveScroll: true,
        });
    }

    return (
        <form onSubmit={handleSubmit} className="grid gap-5">
            <AppUploader
                id="customer_avatar"
                name="avatar"
                variant="avatar"
                label="Profile photo"
                description="PNG, JPG or WEBP (max 2 MB)"
                accept="image/jpeg,image/png,image/webp,image/svg+xml"
                maxSizeMB={2}
                value={form.data.avatar}
                defaultValue={existingAvatar}
                onChange={(file) => form.setData('avatar', file)}
                error={form.errors.avatar}
            />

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
