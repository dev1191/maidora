import { Head, useForm } from '@inertiajs/react';
import i18n from '@/i18n';
import { useTranslation } from 'react-i18next';
import {
    BadgeDollarSign,
    Bell,
    CalendarClock,
    CreditCard,
    Gift,
    HardDrive,
    KeyRound,
    Mail,
    Save,
    Settings2,
    Timer,
    UserCheck,
    Wallet,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { Badge } from '@/components/ui/badge';
import { dashboard } from '@/routes/admin';
import { edit, update } from '@/routes/admin/settings';
import {
    type ApiCredentialItem,
    ApiCredentialsTab,
} from './partials/api-credentials';
import {
    type BookingSettingsData,
    BookingSettingsTab,
} from './partials/booking';
import { type EmailSettingsData, EmailSettingsTab } from './partials/email';
import {
    type GeneralSettingsData,
    GeneralSettingsTab,
    type CurrencyOption,
    type FormatOption,
} from './partials/general';
import {
    type NotificationSettingsData,
    NotificationSettingsTab,
} from './partials/message-templates';
import {
    type OperationsSlaSettingsData,
    OperationsSlaTab,
} from './partials/operations-sla';
import {
    type PaymentGatewayItem,
    PaymentGatewaysTab,
} from './partials/payment-gateways';
import { type PayoutSettingsData, PayoutSettingsTab } from './partials/payout';
import {
    type PricingSettingsData,
    PricingSettingsTab,
} from './partials/pricing';
import {
    type ReferralSettingsData,
    ReferralSettingsTab,
} from './partials/referrals';
import {
    type StorageSettingsData,
    StorageSettingsTab,
} from './partials/storage';
import { type WorkerSettingsData, WorkerSettingsTab } from './partials/worker';

type Props = {
    general: GeneralSettingsData;
    booking: BookingSettingsData;
    payout: PayoutSettingsData;
    worker: WorkerSettingsData;
    pricing: PricingSettingsData;
    notifications: NotificationSettingsData;
    email: EmailSettingsData;
    referral: ReferralSettingsData;
    storage: StorageSettingsData;
    operations_sla: OperationsSlaSettingsData;
    paymentGateways: PaymentGatewayItem[];
    apiCredentials: ApiCredentialItem[];
    timezones: string[];
    currencies: CurrencyOption[];
    dateFormats?: FormatOption[];
    timeFormats?: FormatOption[];
};

type SettingsTab =
    | 'general'
    | 'booking'
    | 'payout'
    | 'worker'
    | 'pricing'
    | 'notifications'
    | 'email'
    | 'referral'
    | 'storage'
    | 'operations-sla'
    | 'payment-gateways'
    | 'api-credentials';

function getInitialTab(): SettingsTab {
    if (typeof window === 'undefined') {
        return 'general';
    }

    const param = new URLSearchParams(window.location.search).get('tab');

    if (
        param === 'general' ||
        param === 'booking' ||
        param === 'payout' ||
        param === 'worker' ||
        param === 'pricing' ||
        param === 'notifications' ||
        param === 'email' ||
        param === 'referral' ||
        param === 'storage' ||
        param === 'operations-sla' ||
        param === 'payment-gateways' ||
        param === 'api-credentials'
    ) {
        return param;
    }

    return 'general';
}

export default function AdminSettings({
    general,
    booking,
    payout,
    worker,
    pricing,
    notifications,
    email,
    referral,
    storage,
    operations_sla,
    paymentGateways,
    apiCredentials,
    timezones,
    currencies,
    dateFormats = [],
    timeFormats = [],
}: Props) {
    const { t } = useTranslation('admin');
    const [activeTab, setActiveTab] = useState<SettingsTab>('general');

    useEffect(() => {
        setActiveTab(getInitialTab());
    }, []);

    const { data, setData, post, processing, errors, recentlySuccessful } =
        useForm({
            _method: 'put' as const,
            ...general,
            ...booking,
            ...payout,
            ...worker,
            ...pricing,
            ...notifications,
            ...email,
            ...referral,
            ...storage,
            light_logo: null as File | null,
            dark_logo: null as File | null,
            favicon: null as File | null,
            remove_light_logo: false,
            remove_dark_logo: false,
            remove_favicon: false,
            reason: '',
        });

    function selectTab(tab: SettingsTab) {
        setActiveTab(tab);

        if (typeof window !== 'undefined') {
            const url = new URL(window.location.href);
            url.searchParams.set('tab', tab);
            window.history.replaceState({}, '', url.toString());
        }
    }

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(update().url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setData((prev) => ({
                    ...prev,
                    light_logo: null,
                    dark_logo: null,
                    favicon: null,
                    remove_light_logo: false,
                    remove_dark_logo: false,
                    remove_favicon: false,
                }));
                toast.success('Settings saved.');
            },
            onError: () => {
                toast.error('Please fix the highlighted errors and try again.');
            },
        });
    }

    const activeGatewayCount = paymentGateways.filter(
        (gateway) => gateway.is_active,
    ).length;

    const generalErrorCount = [
        'platform_name',
        'tagline',
        'support_email',
        'support_phone',
        'default_timezone',
        'default_currency',
        'currency_position',
        'currency_decimal_separator',
        'date_format',
        'time_format',
        'android_app_url',
        'ios_app_url',
        'light_logo',
        'dark_logo',
        'favicon',
    ].filter((key) => Boolean(errors[key as keyof typeof errors])).length;

    const bookingErrorCount = [
        'min_lead_time_minutes',
        'cancellation_cutoff_minutes',
        'reschedule_cutoff_minutes',
        'offer_expiry_seconds',
        'max_dispatch_rounds',
        'quote_expiry_minutes',
    ].filter((key) => Boolean(errors[key as keyof typeof errors])).length;

    const navItems: Array<{
        id: SettingsTab;
        label: string;
        description: string;
        icon: typeof Settings2;
        errorCount?: number;
    }> = [
        {
            id: 'general',
            label: t('settings.nav.general'),
            description: t('settings.nav_desc.general'),
            icon: Settings2,
            errorCount: generalErrorCount,
        },
        {
            id: 'booking',
            label: t('settings.nav.booking'),
            description: t('settings.nav_desc.booking'),
            icon: CalendarClock,
            errorCount: bookingErrorCount,
        },
        {
            id: 'payout',
            label: t('settings.nav.payout'),
            description: t('settings.nav_desc.payout'),
            icon: Wallet,
        },
        {
            id: 'worker',
            label: t('settings.nav.worker'),
            description: t('settings.nav_desc.worker'),
            icon: UserCheck,
        },
        {
            id: 'operations-sla',
            label: t('settings.nav.operations-sla'),
            description: t('settings.nav_desc.operations-sla'),
            icon: Timer,
        },
        {
            id: 'pricing',
            label: t('settings.nav.pricing'),
            description: t('settings.nav_desc.pricing'),
            icon: BadgeDollarSign,
        },
        {
            id: 'notifications',
            label: t('settings.nav.notifications'),
            description: t('settings.nav_desc.notifications'),
            icon: Bell,
        },
        {
            id: 'email',
            label: t('settings.nav.email'),
            description: t('settings.nav_desc.email'),
            icon: Mail,
        },
        {
            id: 'referral',
            label: t('settings.nav.referral'),
            description: t('settings.nav_desc.referral'),
            icon: Gift,
        },
        {
            id: 'storage',
            label: t('settings.nav.storage'),
            description: t('settings.nav_desc.storage'),
            icon: HardDrive,
        },
        {
            id: 'payment-gateways',
            label: t('settings.nav.payment-gateways'),
            description: t('settings.nav_desc.payment-gateways'),
            icon: CreditCard,
        },
        {
            id: 'api-credentials',
            label: t('settings.nav.api-credentials'),
            description: t('settings.nav_desc.api-credentials'),
            icon: KeyRound,
        },
    ];

    const platformSaveBar = (
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-end sm:justify-between">
            <AppInput
                id="reason"
                label={t('settings.save_bar.reason_label')}
                placeholder={t('settings.save_bar.reason_placeholder')}
                value={data.reason}
                onChange={(e) => setData('reason', e.target.value)}
                error={errors.reason}
                containerClassName="flex-1"
            />

            <div className="flex items-center gap-3">
                {recentlySuccessful && (
                    <span className="text-xs font-medium text-muted-foreground">
                        {t('settings.save_bar.saved')}
                    </span>
                )}
                <AppButton type="submit" loading={processing} icon={<Save />}>
                    {t('settings.save_bar.btn_save')}
                </AppButton>
            </div>
        </div>
    );

    return (
        <>
            <Head title={t('settings.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-bold tracking-tight">
                            {t('settings.title')}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('settings.subtitle')}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                        <Badge variant="outline" className="tabular-nums">
                            {t('settings.currency', {
                                currency: data.default_currency || 'NPR',
                            })}
                        </Badge>
                        <Badge variant="outline" className="tabular-nums">
                            {t('settings.gateways', {
                                count: activeGatewayCount,
                                total: paymentGateways.length,
                            })}
                        </Badge>
                        <Badge
                            variant={
                                data.maintenance_mode
                                    ? 'destructive'
                                    : 'secondary'
                            }
                        >
                            {data.maintenance_mode
                                ? t('settings.maintenance_on')
                                : t('settings.live_operations')}
                        </Badge>
                    </div>
                </div>

                <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                    <nav
                        aria-label="Settings sections"
                        className="flex shrink-0 gap-2 overflow-x-auto pb-1 lg:w-64 lg:flex-col lg:overflow-visible lg:pb-0"
                    >
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const active = activeTab === item.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => selectTab(item.id)}
                                    aria-current={active ? 'page' : undefined}
                                    className={`flex min-w-44 items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 lg:min-w-0 ${
                                        active
                                            ? 'border-primary/40 bg-secondary text-foreground'
                                            : 'border-transparent bg-transparent text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                                    }`}
                                >
                                    <Icon
                                        className={`mt-0.5 size-4 shrink-0 ${
                                            active
                                                ? 'text-primary'
                                                : 'text-muted-foreground'
                                        }`}
                                    />
                                    <span className="flex-1">
                                        <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                                            <span>{item.label}</span>
                                            {item.errorCount ? (
                                                <Badge
                                                    variant="destructive"
                                                    className="h-5 px-1.5 text-[11px] tabular-nums"
                                                >
                                                    {item.errorCount}
                                                </Badge>
                                            ) : null}
                                        </span>
                                        <span className="mt-0.5 block text-xs text-muted-foreground">
                                            {item.description}
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </nav>

                    <div className="min-w-0 flex-1">
                        {activeTab === 'general' && (
                            <form onSubmit={submit} className="space-y-6">
                                <GeneralSettingsTab
                                    data={data}
                                    setData={setData}
                                    errors={errors}
                                    timezones={timezones}
                                    currencies={currencies}
                                    dateFormats={dateFormats}
                                    timeFormats={timeFormats}
                                />
                                {platformSaveBar}
                            </form>
                        )}

                        {activeTab === 'booking' && (
                            <form onSubmit={submit} className="space-y-6">
                                <BookingSettingsTab
                                    data={data}
                                    setData={setData}
                                    errors={errors}
                                />
                                {platformSaveBar}
                            </form>
                        )}

                        {activeTab === 'storage' && (
                            <form onSubmit={submit} className="space-y-6">
                                <StorageSettingsTab
                                    data={data}
                                    errors={errors}
                                    onChange={(key, value) =>
                                        setData((prev) => ({
                                            ...prev,
                                            [key]: value,
                                        }))
                                    }
                                />
                                {platformSaveBar}
                            </form>
                        )}

                        {activeTab === 'payout' && (
                            <form onSubmit={submit} className="space-y-6">
                                <PayoutSettingsTab
                                    data={data}
                                    errors={errors}
                                    currencies={currencies}
                                    onChange={(key, value) =>
                                        setData((prev) => ({
                                            ...prev,
                                            [key]: value,
                                        }))
                                    }
                                />
                                {platformSaveBar}
                            </form>
                        )}

                        {activeTab === 'worker' && (
                            <form onSubmit={submit} className="space-y-6">
                                <WorkerSettingsTab
                                    data={data}
                                    errors={errors}
                                    onChange={(key, value) =>
                                        setData((prev) => ({
                                            ...prev,
                                            [key]: value,
                                        }))
                                    }
                                />
                                {platformSaveBar}
                            </form>
                        )}

                        {activeTab === 'operations-sla' && (
                            <OperationsSlaTab initial={operations_sla} />
                        )}

                        {activeTab === 'pricing' && (
                            <form onSubmit={submit} className="space-y-6">
                                <PricingSettingsTab
                                    data={data}
                                    errors={errors}
                                    onChange={(key, value) =>
                                        setData((prev) => ({
                                            ...prev,
                                            [key]: value,
                                        }))
                                    }
                                />
                                {platformSaveBar}
                            </form>
                        )}

                        {activeTab === 'notifications' && (
                            <form onSubmit={submit} className="space-y-6">
                                <NotificationSettingsTab
                                    data={data}
                                    onChange={(key, value) =>
                                        setData((prev) => ({
                                            ...prev,
                                            [key]: value,
                                        }))
                                    }
                                />
                                {platformSaveBar}
                            </form>
                        )}

                        {activeTab === 'email' && (
                            <form onSubmit={submit} className="space-y-6">
                                <EmailSettingsTab
                                    data={data}
                                    errors={errors}
                                    onChange={(key, value) =>
                                        setData((prev) => ({
                                            ...prev,
                                            [key]: value,
                                        }))
                                    }
                                />
                                {platformSaveBar}
                            </form>
                        )}

                        {activeTab === 'referral' && (
                            <form onSubmit={submit} className="space-y-6">
                                <ReferralSettingsTab
                                    data={data}
                                    errors={errors}
                                    currencies={currencies}
                                    onChange={(key, value) =>
                                        setData((prev) => ({
                                            ...prev,
                                            [key]: value,
                                        }))
                                    }
                                />
                                {platformSaveBar}
                            </form>
                        )}

                        {activeTab === 'payment-gateways' && (
                            <PaymentGatewaysTab gateways={paymentGateways} />
                        )}

                        {activeTab === 'api-credentials' && (
                            <ApiCredentialsTab credentials={apiCredentials} />
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

AdminSettings.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: i18n.t('settings.title'),
            href: edit(),
        },
    ],
};
