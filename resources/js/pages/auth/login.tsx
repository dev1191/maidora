import { Form, Head } from '@inertiajs/react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import InputError from '@/components/input-error';
import PasskeyVerify from '@/components/passkey-verify';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Admin & Staff Sign In" />

            {status && (
                <div className="rounded-[10px] border border-primary/30 bg-secondary/50 px-4 py-3 text-sm font-medium text-foreground">
                    {status}
                </div>
            )}
            {/* 
            <PasskeyVerify /> */}

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="space-y-4"
            >
                {({ processing, errors }) => (
                    <div className="grid gap-4">
                        <AppInput
                            id="email"
                            type="email"
                            name="email"
                            label="Work email address"
                            required
                            autoFocus
                            tabIndex={1}
                            autoComplete="email"
                            placeholder="admin@maidora.local"
                            className="h-11 rounded-[10px]"
                            error={errors.email}
                        />

                        <div className="grid gap-2">
                            <div className="flex items-center justify-between gap-2">
                                <Label htmlFor="password">Password</Label>
                                {canResetPassword && (
                                    <TextLink
                                        href={request()}
                                        className="text-sm"
                                        tabIndex={5}
                                    >
                                        Forgot your password?
                                    </TextLink>
                                )}
                            </div>
                            <PasswordInput
                                id="password"
                                name="password"
                                required
                                tabIndex={2}
                                autoComplete="current-password"
                                placeholder="Password"
                                className="h-11 rounded-[10px]"
                            />
                            <InputError message={errors.password} />
                        </div>

                        <div className="flex items-center gap-2.5 pt-1">
                            <Checkbox
                                id="remember"
                                name="remember"
                                tabIndex={3}
                            />
                            <Label
                                htmlFor="remember"
                                className="cursor-pointer font-normal"
                            >
                                Remember me
                            </Label>
                        </div>

                        <AppButton
                            type="submit"
                            className="mt-2 h-11 w-full rounded-[10px] focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.99]"
                            tabIndex={4}
                            loading={processing}
                            data-test="login-button"
                        >
                            Sign in to Portal
                        </AppButton>
                    </div>
                )}
            </Form>
        </>
    );
}

Login.layout = {
    title: 'Maidora Admin & Staff Portal',
    description: 'Sign in for super admins, managers, and authorized staff',
};
