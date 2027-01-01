import { AppCombobox } from '@/components/app-combobox';
import { AppInput } from '@/components/app-input';
import { AppPhoneInput } from '@/components/app-phone-input';
import { AppSelect } from '@/components/app-select';
import { AppUploader } from '@/components/app-uploader';
import InputError from '@/components/input-error';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useTranslation } from 'react-i18next';

export type GeneralSettingsData = {
    platform_name: string;
    tagline: string;
    support_email: string;
    support_phone: string;
    default_timezone: string;
    default_currency: string;
    currency_position: string;
    currency_decimal_separator: string;
    date_format: string;
    time_format: string;
    maintenance_mode: boolean;
    maintenance_text: string;
    android_app_url: string;
    ios_app_url: string;
    light_logo_url?: string | null;
    dark_logo_url?: string | null;
    favicon_url?: string | null;
    light_logo?: File | null;
    dark_logo?: File | null;
    favicon?: File | null;
    remove_light_logo?: boolean;
    remove_dark_logo?: boolean;
    remove_favicon?: boolean;
};

export type CurrencyOption = {
    code: string;
    name: string;
    symbol: string;
};

export type FormatOption = {
    label: string;
    value: string;
};

const CURRENCY_POSITION_OPTIONS: FormatOption[] = [
    { label: 'Left — $199.00', value: 'left' },
    { label: 'Right — 199.00$', value: 'right' },
];

const CURRENCY_DECIMAL_SEPARATOR_OPTIONS: FormatOption[] = [
    { label: 'Dot — 199.00', value: 'dot' },
    { label: 'Comma — 199,00', value: 'comma' },
];

type Props<T extends GeneralSettingsData> = {
    data: T;
    setData: <K extends keyof GeneralSettingsData>(
        key: K,
        value: GeneralSettingsData[K],
    ) => void;
    errors: Partial<Record<keyof GeneralSettingsData, string>>;
    timezones: string[];
    currencies: CurrencyOption[];
    dateFormats?: FormatOption[];
    timeFormats?: FormatOption[];
};

export function GeneralSettingsTab<T extends GeneralSettingsData>({
    data,
    setData,
    errors,
    timezones,
    currencies,
    dateFormats = [],
    timeFormats = [],
}: Props<T>) {
    const { t } = useTranslation('admin');
    const timezoneOptions = (
        timezones.includes(data.default_timezone) || !data.default_timezone
            ? timezones
            : [data.default_timezone, ...timezones]
    ).map((tz) => ({
        label: tz,
        value: tz,
    }));

    const currencyHasCurrent = currencies.some(
        (currency) => currency.code === data.default_currency,
    );
    const currencyOptions = [
        ...(currencyHasCurrent || !data.default_currency
            ? []
            : [
                  {
                      label: data.default_currency,
                      value: data.default_currency,
                  },
              ]),
        ...currencies.map((currency) => ({
            label: `${currency.code} — ${currency.name}`,
            value: currency.code,
            description: currency.symbol || undefined,
            keywords: `${currency.code} ${currency.name} ${currency.symbol}`,
        })),
    ];
    return (
        <Card>
            <CardHeader>
                <CardTitle>{t('settings.general.title')}</CardTitle>
                <CardDescription>
                    {t('settings.general.subtitle')}
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
                <AppInput
                    id="platform_name"
                    label={t('settings.general.label_platform_name')}
                    value={data.platform_name}
                    onChange={(e) => setData('platform_name', e.target.value)}
                    error={errors.platform_name}
                    required
                />

                <AppInput
                    id="tagline"
                    label={t('settings.general.label_tagline')}
                    value={data.tagline}
                    onChange={(e) => setData('tagline', e.target.value)}
                    error={errors.tagline}
                    required
                />

                <AppInput
                    id="support_email"
                    type="email"
                    label={t('settings.general.label_support_email')}
                    value={data.support_email}
                    onChange={(e) => setData('support_email', e.target.value)}
                    error={errors.support_email}
                    required
                />

                <AppPhoneInput
                    id="support_phone"
                    label={t('settings.general.label_support_phone')}
                    value={data.support_phone}
                    onChange={(val) => setData('support_phone', val)}
                    error={errors.support_phone}
                    className="h-11"
                    required
                />

                <AppCombobox
                    id="default_timezone"
                    label={t('settings.general.label_default_timezone')}
                    placeholder={t('settings.general.placeholder_timezone')}
                    emptyText="No timezones found."
                    value={data.default_timezone}
                    onValueChange={(value) =>
                        setData('default_timezone', value)
                    }
                    options={timezoneOptions}
                    error={errors.default_timezone}
                    required
                />

                <AppCombobox
                    id="default_currency"
                    label={t('settings.general.label_default_currency')}
                    placeholder={t('settings.general.placeholder_currency')}
                    emptyText="No currencies found."
                    value={data.default_currency}
                    onValueChange={(value) =>
                        setData('default_currency', value.toUpperCase())
                    }
                    options={currencyOptions}
                    error={errors.default_currency}
                    required
                />

                <AppSelect
                    id="currency_position"
                    label={t('settings.general.label_currency_position')}
                    placeholder={t('settings.general.placeholder_timezone')}
                    value={data.currency_position}
                    onValueChange={(value) =>
                        setData('currency_position', value)
                    }
                    options={CURRENCY_POSITION_OPTIONS}
                    error={errors.currency_position}
                />

                <AppSelect
                    id="currency_decimal_separator"
                    label={t('settings.general.label_decimal_separator')}
                    placeholder={t('settings.general.placeholder_timezone')}
                    value={data.currency_decimal_separator}
                    onValueChange={(value) =>
                        setData('currency_decimal_separator', value)
                    }
                    options={CURRENCY_DECIMAL_SEPARATOR_OPTIONS}
                    error={errors.currency_decimal_separator}
                />

                <AppSelect
                    id="date_format"
                    label={t('settings.general.label_date_format')}
                    placeholder={t('settings.general.placeholder_timezone')}
                    value={data.date_format}
                    onValueChange={(value) => setData('date_format', value)}
                    options={dateFormats}
                    error={errors.date_format}
                />

                <AppSelect
                    id="time_format"
                    label={t('settings.general.label_time_format')}
                    placeholder={t('settings.general.placeholder_timezone')}
                    value={data.time_format}
                    onValueChange={(value) => setData('time_format', value)}
                    options={timeFormats}
                    error={errors.time_format}
                />

                <AppInput
                    id="android_app_url"
                    type="url"
                    label={t('settings.general.label_android_app_url')}
                    value={data.android_app_url}
                    placeholder={t('settings.general.placeholder_android')}
                    onChange={(e) => setData('android_app_url', e.target.value)}
                    error={errors.android_app_url}
                />

                <AppInput
                    id="ios_app_url"
                    type="url"
                    label={t('settings.general.label_ios_app_url')}
                    value={data.ios_app_url}
                    placeholder={t('settings.general.placeholder_ios')}
                    onChange={(e) => setData('ios_app_url', e.target.value)}
                    error={errors.ios_app_url}
                />

                <div className="grid gap-4 pt-2 sm:col-span-2 sm:grid-cols-3">
                    <AppUploader
                        id="light_logo"
                        label={t('settings.general.label_light_logo')}
                        description={t('settings.general.desc_light_logo')}
                        accept="image/jpeg,image/png,image/webp,image/svg+xml"
                        maxSizeMB={2}
                        value={
                            data.remove_light_logo
                                ? null
                                : (data.light_logo ??
                                  data.light_logo_url ??
                                  null)
                        }
                        onChange={(file) => {
                            setData('light_logo', file);
                            setData('remove_light_logo', file === null);
                        }}
                        onRemove={() => {
                            setData('light_logo', null);
                            setData('remove_light_logo', true);
                        }}
                        error={errors.light_logo}
                    />

                    <AppUploader
                        id="dark_logo"
                        label={t('settings.general.label_dark_logo')}
                        description={t('settings.general.desc_dark_logo')}
                        accept="image/jpeg,image/png,image/webp,image/svg+xml"
                        maxSizeMB={2}
                        value={
                            data.remove_dark_logo
                                ? null
                                : (data.dark_logo ?? data.dark_logo_url ?? null)
                        }
                        onChange={(file) => {
                            setData('dark_logo', file);
                            setData('remove_dark_logo', file === null);
                        }}
                        onRemove={() => {
                            setData('dark_logo', null);
                            setData('remove_dark_logo', true);
                        }}
                        error={errors.dark_logo}
                    />

                    <AppUploader
                        id="favicon"
                        label={t('settings.general.label_favicon')}
                        description={t('settings.general.desc_favicon')}
                        accept="image/png,image/webp,image/svg+xml,image/x-icon,.ico"
                        maxSizeMB={1}
                        value={
                            data.remove_favicon
                                ? null
                                : (data.favicon ?? data.favicon_url ?? null)
                        }
                        onChange={(file) => {
                            setData('favicon', file);
                            setData('remove_favicon', file === null);
                        }}
                        onRemove={() => {
                            setData('favicon', null);
                            setData('remove_favicon', true);
                        }}
                        error={errors.favicon}
                    />
                </div>

                <div className="flex items-center gap-3 pt-2 sm:col-span-2">
                    <Checkbox
                        id="maintenance_mode"
                        checked={data.maintenance_mode}
                        onCheckedChange={(checked) =>
                            setData('maintenance_mode', checked === true)
                        }
                    />
                    <Label htmlFor="maintenance_mode">
                        {t('settings.general.checkbox_maintenance')}
                    </Label>
                </div>

                <div className="grid gap-2 sm:col-span-2">
                    <Label htmlFor="maintenance_text">
                        {t('settings.general.label_maintenance_message')}
                    </Label>
                    <Textarea
                        id="maintenance_text"
                        rows={3}
                        value={data.maintenance_text}
                        onChange={(e) =>
                            setData('maintenance_text', e.target.value)
                        }
                        placeholder={t(
                            'settings.general.placeholder_maintenance',
                        )}
                        aria-invalid={Boolean(errors.maintenance_text)}
                        required
                    />
                    <InputError message={errors.maintenance_text} />
                </div>
            </CardContent>
        </Card>
    );
}
