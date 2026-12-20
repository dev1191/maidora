import { Link } from '@inertiajs/react';
import { areas as areasRoute, contact as contactRoute } from '@/routes/website';

export function TrustSection() {
    return (
        <section className="border-y border-[var(--hm-line)] bg-[var(--hm-surface)]">
            <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="max-w-xl space-y-2">
                        <h2 className="text-2xl font-bold text-[var(--hm-ink)] sm:text-3xl">
                            Built for reliability at your doorstep
                        </h2>
                        <p className="text-base leading-relaxed text-[var(--hm-muted)]">
                            Every booking is backed by verified helpers and
                            automatic backup dispatch.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-4 text-base">
                        <Link
                            href={areasRoute().url}
                            className="font-semibold text-[var(--hm-ink)] underline underline-offset-4"
                        >
                            Service areas
                        </Link>
                        <Link
                            href={contactRoute().url}
                            className="font-semibold text-[var(--hm-muted)] underline underline-offset-4 hover:text-[var(--hm-ink)]"
                        >
                            Contact support
                        </Link>
                    </div>
                </div>

                <div className="grid items-start gap-10 lg:grid-cols-12">
                    <div className="flex flex-col flex-wrap items-center justify-center gap-6 sm:flex-row lg:col-span-7">
                        <div className="flex min-w-[300px] shrink-0 flex-col items-center">
                            <img
                                src="/images/screen/maidora-N-10-trust-passport.png"
                                alt="Maidora Trust Passport screen showing helper verification details"
                                width={300}
                                height={600}
                                loading="lazy"
                                className="h-auto w-[300px] max-w-none min-w-[300px] shrink-0 object-contain"
                            />
                        </div>
                        <div className="flex min-w-[300px] shrink-0 flex-col items-center">
                            <img
                                src="/images/screen/maidora-C-36-pro-profile.png"
                                alt="Maidora helper profile screen"
                                width={300}
                                height={600}
                                loading="lazy"
                                className="h-auto w-[300px] max-w-none min-w-[300px] shrink-0 object-contain"
                            />
                            <span className="mt-2 text-xs text-[var(--hm-muted)]">
                                Sample screen
                            </span>
                        </div>
                    </div>

                    <div className="divide-y divide-[var(--hm-line)] border-y border-[var(--hm-line)] lg:col-span-5">
                        <div className="space-y-1.5 py-5">
                            <h3 className="text-lg font-semibold text-[var(--hm-ink)]">
                                Background &amp; ID verified
                            </h3>
                            <p className="text-base leading-relaxed text-[var(--hm-muted)]">
                                Every helper completes identity checks and
                                in-person onboarding before their first booking.
                            </p>
                        </div>
                        <div className="space-y-1.5 py-5">
                            <h3 className="text-lg font-semibold text-[var(--hm-ink)]">
                                Auto-reassign if delayed
                            </h3>
                            <p className="text-base leading-relaxed text-[var(--hm-muted)]">
                                If your assigned helper cannot make it, Maidora
                                automatically dispatches the next nearest
                                helper.
                            </p>
                        </div>
                        <div className="space-y-1.5 py-5">
                            <h3 className="text-lg font-semibold text-[var(--hm-ink)]">
                                4-digit start OTP
                            </h3>
                            <p className="text-base leading-relaxed text-[var(--hm-muted)]">
                                Your session timer only starts when you share
                                your start OTP at the door.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
