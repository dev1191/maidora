import { Form, Head, usePage } from '@inertiajs/react';
import { Send } from 'lucide-react';
import type { CSSProperties } from 'react';
import { store } from '@/actions/App/Http/Controllers/Website/ContactController';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';
import { PhoneInput } from '@/components/ui/phone-input';

type Props = {
    supportEmail: string;
    supportPhone: string;
};

export default function Contact({ supportEmail, supportPhone }: Props) {
    const { flash } = usePage().props;

    return (
        <>
            <Head title="Contact Us" />

            <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-12 lg:py-20">
                <div className="space-y-6 lg:col-span-5">
                    <h1
                        className="hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground"
                        style={{ '--i': 0 } as CSSProperties}
                    >
                        Contact our team
                    </h1>
                    <p
                        className="hm-enter max-w-[46ch] text-base leading-relaxed text-muted-foreground"
                        style={{ '--i': 1 } as CSSProperties}
                    >
                        Have questions about service zones, worker onboarding,
                        or support? Send us a message and we will get back to
                        you.
                    </p>

                    <div
                        className="hm-enter ruled text-sm"
                        style={{ '--i': 2 } as CSSProperties}
                    >
                        <div className="flex items-center justify-between gap-4 py-4">
                            <span className="font-medium text-muted-foreground">
                                Email
                            </span>
                            <span className="font-semibold text-foreground">
                                {supportEmail}
                            </span>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-4">
                            <span className="font-medium text-muted-foreground">
                                Phone
                            </span>
                            <span className="num font-semibold text-foreground">
                                {supportPhone}
                            </span>
                        </div>
                    </div>
                </div>

                <div
                    className="hm-enter rounded-[12px] border border-border bg-background p-6 sm:p-8 lg:col-span-7"
                    style={{ '--i': 2 } as CSSProperties}
                >
                    {flash?.success && (
                        <div className="mb-6 rounded-[10px] border border-primary/25 bg-primary/10 px-4 py-3 text-sm font-medium text-foreground">
                            {flash.success}
                        </div>
                    )}

                    <Form
                        {...store.form()}
                        resetOnSuccess
                        className="space-y-5"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="hidden" aria-hidden="true">
                                    <label htmlFor="company_website">
                                        Website
                                    </label>
                                    <input
                                        id="company_website"
                                        name="company_website"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                    />
                                </div>

                                <AppInput
                                    id="name"
                                    name="name"
                                    label="Full name"
                                    required
                                    placeholder="Your name"
                                    error={errors.name}
                                />

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <AppInput
                                        id="email"
                                        name="email"
                                        type="email"
                                        label="Email"
                                        placeholder="you@example.com"
                                        error={errors.email}
                                    />
                                    <div className="grid gap-2">
                                        <Label htmlFor="phone">Phone</Label>
                                        <PhoneInput
                                            id="phone"
                                            name="phone"
                                            placeholder="9800000000"
                                            className="h-11 rounded-[10px]"
                                        />
                                        <InputError message={errors.phone} />
                                    </div>
                                </div>

                                <AppInput
                                    id="subject"
                                    name="subject"
                                    label="Subject"
                                    required
                                    placeholder="How can we help?"
                                    error={errors.subject}
                                />

                                <div className="grid gap-2">
                                    <Label htmlFor="message">Message</Label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        required
                                        placeholder="Tell us more..."
                                        className="flex w-full rounded-[10px] border border-input bg-transparent px-3 py-2.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none"
                                    />
                                    <InputError message={errors.message} />
                                </div>

                                <AppButton
                                    type="submit"
                                    loading={processing}
                                    icon={<Send />}
                                    className="h-11 rounded-[10px] px-7"
                                >
                                    Send Message
                                </AppButton>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </>
    );
}
