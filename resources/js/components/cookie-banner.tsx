import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { privacy as privacyRoute } from '@/routes/website';

export type CookieConsent = 'essential' | 'all';

const CONSENT_STORAGE_KEY = 'maidora.cookie-consent';

type CookieBannerProps = {
    onConsent?: (consent: CookieConsent) => void;
};

export function CookieBanner({ onConsent }: CookieBannerProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        try {
            const storedConsent =
                window.localStorage.getItem(CONSENT_STORAGE_KEY);

            if (storedConsent !== 'essential' && storedConsent !== 'all') {
                setIsVisible(true);
            }
        } catch {
            setIsVisible(true);
        }
    }, []);

    if (!isVisible) {
        return null;
    }

    const handleConsent = (consent: CookieConsent) => {
        try {
            window.localStorage.setItem(CONSENT_STORAGE_KEY, consent);
        } catch {
            // Keep the choice for this page view when storage is unavailable.
        }

        setIsVisible(false);
        onConsent?.(consent);
    };

    return (
        <div className="pointer-events-none fixed inset-0 z-40 flex items-end justify-center p-4 pb-6 sm:p-6 sm:pb-8">
            <div
                role="region"
                aria-label="Your cookie choices"
                aria-describedby="cookie-banner-description"
                className="pointer-events-auto w-full max-w-[46rem] rounded-2xl bg-[var(--color-paper)] p-5 shadow-lg sm:p-6"
            >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <p
                        id="cookie-banner-description"
                        className="max-w-[56ch] text-left text-[15px] leading-relaxed text-[var(--hm-muted)]"
                    >
                        We use essential cookies to keep Maidora working. With
                        your permission, we also use optional cookies to improve
                        the site. Read our{' '}
                        <Link
                            href={privacyRoute()}
                            className="font-semibold text-[var(--hm-ink)] underline underline-offset-4 hover:text-[var(--hm-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                        >
                            privacy policy
                        </Link>
                        .
                    </p>

                    <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
                        <button
                            type="button"
                            onClick={() => handleConsent('essential')}
                            className="inline-flex h-11 items-center justify-center rounded-[10px] bg-[var(--hm-surface)] px-5 text-sm font-semibold text-[var(--hm-ink)] hover:bg-[var(--color-paper-3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                        >
                            Essential only
                        </button>
                        <button
                            type="button"
                            onClick={() => handleConsent('all')}
                            className="inline-flex h-11 items-center justify-center rounded-[10px] bg-[var(--hm-accent)] px-5 text-sm font-semibold text-[var(--hm-accent-ink)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                        >
                            Accept all
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
