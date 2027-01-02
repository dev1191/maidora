import { useForm } from '@inertiajs/react';
import { CheckCircle2, CreditCard, KeyRound, Save } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { AppTagInput } from '@/components/app-tag-input';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { update as updatePaymentGateway } from '@/routes/admin/settings/payment-gateways';
import { useTranslation } from 'react-i18next';

const GATEWAY_LOGOS: Record<string, string> = {
    stripe: '/storage/gateways/stripe.png',
    razorpay: '/storage/gateways/razorpay.svg',
    paypal: '/storage/gateways/paypal.png',
};

export type PaymentGatewayCredentialField = {
    key: string;
    label: string;
    secret: boolean;
    placeholder: string;
};

export type PaymentGatewayCredentialState = {
    value: string;
    has_value: boolean;
    masked: string | null;
};

export type PaymentGatewayItem = {
    id: number;
    code: string;
    name: string;
    driver: string;
    description: string | null;
    is_active: boolean;
    is_test_mode: boolean;
    sort_order: number;
    supported_currencies?: string[];
    checkout_mode?: string | null;
    merchant_country_code?: string | null;
    merchant_identifier?: string | null;
    merchant_id?: string | null;
    google_pay_enabled?: boolean;
    apple_pay_enabled?: boolean;
    credential_fields: PaymentGatewayCredentialField[];
    credentials: Record<string, PaymentGatewayCredentialState>;
};

function GatewayEditor({ gateway }: { gateway: PaymentGatewayItem }) {
    const { t } = useTranslation('admin');
    const initialCredentials = Object.fromEntries(
        gateway.credential_fields.map((field) => [
            field.key,
            gateway.credentials[field.key]?.value ?? '',
        ]),
    );

    const { data, setData, put, processing, errors, recentlySuccessful } =
        useForm({
            is_active: gateway.is_active,
            is_test_mode: gateway.is_test_mode,
            sort_order: gateway.sort_order,
            supported_currencies: (gateway.supported_currencies ?? []).join(
                ', ',
            ),
            checkout_mode: gateway.checkout_mode ?? '',
            merchant_country_code: gateway.merchant_country_code ?? 'IN',
            merchant_identifier: gateway.merchant_identifier ?? '',
            merchant_id: gateway.merchant_id ?? '',
            google_pay_enabled: gateway.google_pay_enabled ?? false,
            apple_pay_enabled: gateway.apple_pay_enabled ?? false,
            credentials: initialCredentials,
        });

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        put(updatePaymentGateway(gateway.code).url, {
            preserveScroll: true,
        });
    }

    const secretFields = gateway.credential_fields.filter(
        (field) => field.secret,
    );
    const configuredSecretsCount = secretFields.filter(
        (field) => gateway.credentials[field.key]?.has_value,
    ).length;

    return (
        <form
            onSubmit={submit}
            className="divide-y divide-border rounded-xl border border-border bg-card"
        >
            <div className="flex flex-wrap items-start justify-between gap-4 p-5">
                <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                        {GATEWAY_LOGOS[gateway.code] && (
                            <img
                                src={GATEWAY_LOGOS[gateway.code]}
                                alt={gateway.name}
                                className="h-6 w-auto rounded object-contain"
                            />
                        )}

                        <Badge
                            variant={data.is_active ? 'default' : 'secondary'}
                        >
                            {data.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                        <Badge variant="outline">
                            {data.is_test_mode ? 'Test Mode' : 'Live Mode'}
                        </Badge>
                    </div>
                    {gateway.description && (
                        <p className="text-sm text-muted-foreground">
                            {gateway.description}
                        </p>
                    )}
                </div>

                {secretFields.length > 0 && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
                        <KeyRound className="size-3.5" />
                        <span>
                            {configuredSecretsCount}/{secretFields.length}{' '}
                            secrets saved
                        </span>
                    </div>
                )}
            </div>

            <div className="grid gap-4 p-5 sm:grid-cols-3">
                <label
                    htmlFor={`${gateway.code}_is_active`}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-3.5 py-2.5 transition-colors duration-150 hover:bg-secondary/40"
                >
                    <Checkbox
                        id={`${gateway.code}_is_active`}
                        checked={data.is_active}
                        onCheckedChange={(checked) =>
                            setData('is_active', checked === true)
                        }
                    />
                    <span className="text-sm font-medium">
                        {t('settings.payment_gateways.label_is_active', {
                            name: gateway.name,
                        })}
                    </span>
                </label>

                <label
                    htmlFor={`${gateway.code}_is_test_mode`}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-3.5 py-2.5 transition-colors duration-150 hover:bg-secondary/40"
                >
                    <Checkbox
                        id={`${gateway.code}_is_test_mode`}
                        checked={data.is_test_mode}
                        onCheckedChange={(checked) =>
                            setData('is_test_mode', checked === true)
                        }
                    />
                    <span className="text-sm font-medium">
                        {t('settings.payment_gateways.label_is_test_mode')}
                    </span>
                </label>

                <AppInput
                    id={`${gateway.code}_sort_order`}
                    type="number"
                    label={t('settings.payment_gateways.label_sort_order')}
                    min={0}
                    max={100}
                    value={data.sort_order}
                    onChange={(e) =>
                        setData('sort_order', Number(e.target.value))
                    }
                    error={errors.sort_order}
                />

                {gateway.driver !== 'cash' && (
                    <AppSelect
                        id={`${gateway.code}_checkout_mode`}
                        label="Checkout Mode"
                        value={data.checkout_mode || 'default'}
                        onValueChange={(value) =>
                            setData(
                                'checkout_mode',
                                value === 'default' ? '' : value,
                            )
                        }
                        options={[
                            {
                                value: 'default',
                                label: 'Follow global default',
                            },
                            { value: 'web', label: 'Web checkout' },
                            { value: 'sdk', label: 'Native SDK' },
                        ]}
                        error={errors.checkout_mode}
                    />
                )}
            </div>

            {gateway.driver === 'stripe' && (
                <div className="grid gap-4 p-5 sm:grid-cols-2">
                    <AppInput
                        id={`${gateway.code}_merchant_country_code`}
                        label="Merchant Country Code"
                        placeholder="IN"
                        maxLength={2}
                        value={data.merchant_country_code}
                        onChange={(e) =>
                            setData(
                                'merchant_country_code',
                                e.target.value.toUpperCase(),
                            )
                        }
                        error={errors.merchant_country_code}
                    />
                    <AppInput
                        id={`${gateway.code}_merchant_identifier`}
                        label="Apple Pay Merchant ID"
                        placeholder="merchant.com.maidora.app"
                        value={data.merchant_identifier}
                        onChange={(e) =>
                            setData('merchant_identifier', e.target.value)
                        }
                        error={errors.merchant_identifier}
                    />
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.google_pay_enabled}
                            onCheckedChange={(checked) =>
                                setData('google_pay_enabled', checked === true)
                            }
                        />
                        Enable Google Pay
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.apple_pay_enabled}
                            onCheckedChange={(checked) =>
                                setData('apple_pay_enabled', checked === true)
                            }
                        />
                        Enable Apple Pay
                    </label>
                </div>
            )}

            {gateway.driver === 'paypal' && (
                <div className="p-5 sm:max-w-sm">
                    <AppInput
                        id={`${gateway.code}_merchant_id`}
                        label="PayPal Merchant ID (for SDK v3)"
                        placeholder="ABCDEFGHIJKLM"
                        value={data.merchant_id}
                        onChange={(e) => setData('merchant_id', e.target.value)}
                        error={errors.merchant_id}
                    />
                </div>
            )}

            <div className="space-y-4 p-5">
                <div>
                    <h3 className="text-sm font-semibold text-foreground">
                        {t('settings.payment_gateways.label_api_credentials')}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                        {t('settings.payment_gateways.desc_api_credentials')}
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    {gateway.credential_fields.map((field) => {
                        const stored = gateway.credentials[field.key];
                        const fieldId = `${gateway.code}_${field.key}`;
                        const errorKey =
                            `credentials.${field.key}` as keyof typeof errors;

                        if (!field.secret) {
                            return (
                                <AppInput
                                    key={field.key}
                                    id={fieldId}
                                    label={field.label}
                                    value={data.credentials[field.key] ?? ''}
                                    placeholder={
                                        stored?.masked ?? field.placeholder
                                    }
                                    onChange={(e) =>
                                        setData('credentials', {
                                            ...data.credentials,
                                            [field.key]: e.target.value,
                                        })
                                    }
                                    error={errors[errorKey] as string}
                                />
                            );
                        }

                        return (
                            <div key={field.key} className="grid gap-2">
                                <div className="flex items-center justify-between gap-2">
                                    <Label htmlFor={fieldId}>
                                        {field.label}
                                    </Label>
                                    {stored?.has_value ? (
                                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                            <CheckCircle2 className="size-3 text-primary" />
                                            <span>{stored.masked}</span>
                                        </span>
                                    ) : (
                                        <span className="text-xs text-muted-foreground">
                                            Not set
                                        </span>
                                    )}
                                </div>

                                <PasswordInput
                                    id={fieldId}
                                    className="h-11 rounded-[10px]"
                                    value={data.credentials[field.key] ?? ''}
                                    placeholder={
                                        stored?.has_value
                                            ? 'Leave blank to keep existing secret'
                                            : field.placeholder
                                    }
                                    onChange={(e) =>
                                        setData('credentials', {
                                            ...data.credentials,
                                            [field.key]: e.target.value,
                                        })
                                    }
                                />
                                <InputError
                                    message={errors[errorKey] as string}
                                />
                            </div>
                        );
                    })}
                </div>

                <div className="space-y-2 border-t border-border pt-4">
                    <AppTagInput
                        id={`${gateway.code}_supported_currencies`}
                        label="Supported Currencies"
                        placeholder="Add 3-letter code (e.g. INR, USD) and press Enter"
                        helperText="Leave empty to allow all currencies. Used to filter gateways per country/currency."
                        value={data.supported_currencies
                            .split(',')
                            .map((item) => item.trim().toUpperCase())
                            .filter(Boolean)}
                        onChange={(tags) =>
                            setData(
                                'supported_currencies',
                                tags.map((t) => t.toUpperCase()).join(', '),
                            )
                        }
                        error={errors.supported_currencies}
                    />
                </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-5 py-4">
                {recentlySuccessful && (
                    <span className="text-xs font-medium text-muted-foreground">
                        {t('settings.save_bar.saved')}
                    </span>
                )}
                <AppButton type="submit" loading={processing} icon={<Save />}>
                    {t('settings.payment_gateways.btn_save_credentials', {
                        name: gateway.name,
                    })}
                </AppButton>
            </div>
        </form>
    );
}

export function PaymentGatewaysTab({
    gateways,
}: {
    gateways: PaymentGatewayItem[];
}) {
    if (gateways.length === 0) {
        return (
            <div className="rounded-xl border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">
                No payment gateways configured yet.
            </div>
        );
    }

    return (
        <Tabs defaultValue={gateways[0].code} className="gap-4">
            <TabsList className="h-auto w-full flex-wrap justify-start gap-2 bg-transparent p-0">
                {gateways.map((gateway) => (
                    <TabsTrigger
                        key={gateway.id}
                        value={gateway.code}
                        className="h-auto flex-1 justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-left text-muted-foreground transition-colors duration-150 hover:bg-secondary/40 hover:text-foreground active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 data-[state=active]:border-primary/50 data-[state=active]:bg-secondary data-[state=active]:text-foreground data-[state=active]:shadow-none sm:min-w-52"
                    >
                        <span className="flex items-center gap-3">
                            <CreditCard className="size-4 shrink-0" />
                            <span>
                                <span className="block text-sm font-semibold text-foreground">
                                    {gateway.name}
                                </span>
                                <span className="block text-xs font-normal text-muted-foreground">
                                    {gateway.is_test_mode
                                        ? 'Test mode'
                                        : 'Live mode'}
                                </span>
                            </span>
                        </span>

                        <Badge
                            variant={
                                gateway.is_active ? 'default' : 'secondary'
                            }
                        >
                            {gateway.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                    </TabsTrigger>
                ))}
            </TabsList>

            {gateways.map((gateway) => (
                <TabsContent key={gateway.id} value={gateway.code}>
                    <GatewayEditor gateway={gateway} />
                </TabsContent>
            ))}
        </Tabs>
    );
}
