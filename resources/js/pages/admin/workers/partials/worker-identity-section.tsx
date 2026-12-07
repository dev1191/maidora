import { AppInput } from '@/components/app-input';
import { AppPhoneInput } from '@/components/app-phone-input';
import { AppUploader } from '@/components/app-uploader';

type Props = {
    data: {
        display_name: string;
        phone: string;
        email: string;
        password: string;
        avatar?: File | string | null;
    };
    errors: Partial<
        Record<
            'display_name' | 'phone' | 'email' | 'password' | 'avatar',
            string
        >
    >;
    onChange: (
        field: 'display_name' | 'phone' | 'email' | 'password',
        value: string,
    ) => void;
    onAvatarChange?: (file: File | null) => void;
};

export function WorkerIdentitySection({
    data,
    errors,
    onChange,
    onAvatarChange,
}: Props) {
    return (
        <section className="space-y-4 rounded-xl border bg-card p-6">
            <div className="space-y-1">
                <h2 className="text-base font-semibold">
                    Identity &amp; access
                </h2>
                <p className="text-sm text-muted-foreground">
                    Basic contact details used for worker app login and
                    dispatch.
                </p>
            </div>

            {onAvatarChange && (
                <AppUploader
                    variant="avatar"
                    label="Profile photo"
                    value={data.avatar ?? null}
                    accept="image/*"
                    maxSizeMB={2}
                    error={errors.avatar}
                    onChange={onAvatarChange}
                />
            )}

            <div className="grid gap-4 md:grid-cols-2">
                <AppInput
                    id="worker-name"
                    label="Full name"
                    placeholder="e.g. Chandra Kali"
                    value={data.display_name}
                    onChange={(e) => onChange('display_name', e.target.value)}
                    error={errors.display_name}
                    required
                />
                <AppPhoneInput
                    id="worker-phone"
                    label="Phone number"
                    value={data.phone}
                    onChange={(val) => onChange('phone', val ?? '')}
                    error={errors.phone}
                    required
                />
                <AppInput
                    id="worker-email"
                    label="Email (optional)"
                    type="email"
                    placeholder="worker@example.com"
                    value={data.email}
                    onChange={(e) => onChange('email', e.target.value)}
                    error={errors.email}
                />
                <AppInput
                    id="worker-password"
                    label="Password (optional)"
                    type="password"
                    placeholder="Auto-generated if left blank"
                    value={data.password}
                    onChange={(e) => onChange('password', e.target.value)}
                    error={errors.password}
                />
            </div>
        </section>
    );
}
