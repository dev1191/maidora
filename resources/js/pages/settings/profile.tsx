import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Save } from 'lucide-react';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppUploader } from '@/components/app-uploader';
import DeleteUser from '@/components/delete-user';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { useInitials } from '@/hooks/use-initials';
import { edit } from '@/routes/profile';
import { send } from '@/routes/verification';
import type { Auth } from '@/types';

type PageProps = {
    auth: Auth;
};

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage<PageProps>().props;
    const getInitials = useInitials();

    const form = useForm({
        _method: 'patch' as const,
        name: auth.user.name,
        email: auth.user.email,
        avatar: null as File | null,
        remove_avatar: false,
    });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        form.post(ProfileController.update().url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                form.setData((prev) => ({
                    ...prev,
                    avatar: null,
                    remove_avatar: false,
                }));
            },
        });
    }

    const avatarPreview = form.data.remove_avatar
        ? null
        : (form.data.avatar ?? auth.user.avatar ?? null);

    return (
        <>
            <Head title="Profile settings" />

            <h1 className="sr-only">Profile settings</h1>

            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Profile Information</CardTitle>
                        <CardDescription>
                            Update your profile photo, name, and email address.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <AppUploader
                                id="avatar"
                                variant="avatar"
                                label="Profile photo"
                                description="JPG, PNG, WEBP or SVG up to 2 MB"
                                accept="image/jpeg,image/png,image/webp,image/svg+xml"
                                maxSizeMB={2}
                                fallback={getInitials(auth.user.name)}
                                value={avatarPreview}
                                onChange={(file) => {
                                    form.setData((prev) => ({
                                        ...prev,
                                        avatar: file,
                                        remove_avatar: file === null,
                                    }));
                                }}
                                onRemove={() => {
                                    form.setData((prev) => ({
                                        ...prev,
                                        avatar: null,
                                        remove_avatar: true,
                                    }));
                                }}
                                error={form.errors.avatar}
                            />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <AppInput
                                    id="name"
                                    label="Name"
                                    value={form.data.name}
                                    onChange={(e) =>
                                        form.setData('name', e.target.value)
                                    }
                                    name="name"
                                    required
                                    autoComplete="name"
                                    placeholder="Full name"
                                    error={form.errors.name}
                                />

                                <AppInput
                                    id="email"
                                    type="email"
                                    label="Email address"
                                    value={form.data.email}
                                    onChange={(e) =>
                                        form.setData('email', e.target.value)
                                    }
                                    name="email"
                                    required
                                    autoComplete="username"
                                    placeholder="Email address"
                                    error={form.errors.email}
                                />
                            </div>

                            {mustVerifyEmail &&
                                auth.user.email_verified_at === null && (
                                    <div className="rounded-lg border border-border bg-secondary/40 p-3 text-sm">
                                        <p className="text-muted-foreground">
                                            Your email address is unverified.{' '}
                                            <Link
                                                href={send()}
                                                as="button"
                                                className="font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-ring active:opacity-80 disabled:pointer-events-none disabled:opacity-50"
                                            >
                                                Click here to re-send the
                                                verification email.
                                            </Link>
                                        </p>

                                        {status ===
                                            'verification-link-sent' && (
                                            <p className="mt-2 text-xs font-medium text-primary">
                                                A new verification link has been
                                                sent to your email address.
                                            </p>
                                        )}
                                    </div>
                                )}

                            <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
                                {form.recentlySuccessful && (
                                    <span className="text-xs font-medium text-muted-foreground">
                                        Saved
                                    </span>
                                )}
                                <AppButton
                                    type="submit"
                                    loading={form.processing}
                                    icon={<Save />}
                                    data-test="update-profile-button"
                                >
                                    Save Profile
                                </AppButton>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <DeleteUser />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Profile.layout = {
    breadcrumbs: [
        {
            title: 'Profile settings',
            href: edit(),
        },
    ],
};
