import { router, useForm, usePage } from '@inertiajs/react';
import { KeyRound, Trash2, Upload } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { destroy, upsert } from '@/routes/admin/settings/api-credentials';
import { useTranslation } from 'react-i18next';

export type ApiCredentialItem = {
    id: number | null;
    provider: string;
    name: string;
    description: string | null;
    is_active: boolean;
    has_credentials: boolean;
    meta: {
        project_id?: string;
        client_email?: string;
        file_name?: string;
    };
    updated_at_formatted: string | null;
};

function ApiCredentialCard({ item }: { item: ApiCredentialItem }) {
    const { t } = useTranslation('admin');
    const { isDemo } = usePage<{ isDemo?: boolean }>().props;
    const form = useForm<{
        _method: string;
        name: string;
        description: string;
        is_active: boolean;
        credentials_file: File | null;
        credentials: {
            account_sid: string;
            auth_token: string;
            from_number: string;
            app_id: string;
        };
    }>({
        _method: 'PUT',
        name: item.name,
        description: item.description ?? '',
        is_active: item.is_active,
        credentials_file: null,
        credentials: {
            account_sid: '',
            auth_token: '',
            from_number: '',
            app_id: '',
        },
    });

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        form.post(upsert.url(item.provider), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => form.setData('credentials_file', null),
        });
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <KeyRound className="size-4 text-muted-foreground" />
                        <CardTitle className="text-base">{item.name}</CardTitle>
                        <Badge
                            variant={item.is_active ? 'default' : 'secondary'}
                        >
                            {item.is_active
                                ? t('settings.payment_gateways.status_active')
                                : t(
                                      'settings.payment_gateways.status_inactive',
                                  )}
                        </Badge>
                        {item.has_credentials && (
                            <Badge variant="outline">
                                {t('settings.api_credentials.badge_configured')}
                            </Badge>
                        )}
                    </div>
                    {item.description && (
                        <CardDescription>{item.description}</CardDescription>
                    )}
                </div>

                {item.has_credentials && (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={Boolean(isDemo)}
                        title={isDemo ? 'Disabled in demo mode' : undefined}
                        onClick={() =>
                            router.delete(destroy.url(item.provider), {
                                preserveScroll: true,
                            })
                        }
                    >
                        <Trash2 className="mr-1.5 size-3.5 text-destructive" />
                        {t('settings.payment_gateways.btn_remove')}
                    </Button>
                )}
            </CardHeader>
            <CardContent>
                <form onSubmit={submit} className="space-y-4">
                    {item.has_credentials && item.provider === 'firebase' && (
                        <div className="rounded-lg border border-border bg-muted/30 p-3 text-xs">
                            <p className="font-medium">
                                {t(
                                    'settings.api_credentials.active_service_account',
                                )}
                            </p>
                            <div className="mt-1 grid gap-1 text-muted-foreground sm:grid-cols-3">
                                <span>
                                    {t(
                                        'settings.api_credentials.field_project',
                                    )}
                                    :{' '}
                                    <strong className="text-foreground">
                                        {item.meta.project_id ?? '—'}
                                    </strong>
                                </span>
                                <span>
                                    {t('settings.api_credentials.field_client')}
                                    :{' '}
                                    <strong className="text-foreground">
                                        {item.meta.client_email ?? '—'}
                                    </strong>
                                </span>
                                <span>
                                    {t('settings.api_credentials.field_file')}:{' '}
                                    <strong className="text-foreground">
                                        {item.meta.file_name ?? '—'}
                                    </strong>
                                </span>
                            </div>
                        </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                        <AppInput
                            label={t(
                                'settings.api_credentials.label_display_name',
                            )}
                            value={form.data.name}
                            onChange={(e) =>
                                form.setData('name', e.target.value)
                            }
                            error={form.errors.name}
                            required
                        />
                        {item.provider === 'twilio' ? (
                            <>
                                <AppInput
                                    label={t(
                                        'settings.api_credentials.label_account_sid',
                                    )}
                                    placeholder={
                                        item.has_credentials
                                            ? 'Leave blank to keep existing'
                                            : 'AC...'
                                    }
                                    value={form.data.credentials.account_sid}
                                    onChange={(e) =>
                                        form.setData('credentials', {
                                            ...form.data.credentials,
                                            account_sid: e.target.value,
                                        })
                                    }
                                />
                                <div className="grid gap-2">
                                    <Label
                                        htmlFor={`cred-token-${item.provider}`}
                                    >
                                        {t(
                                            'settings.api_credentials.label_auth_token',
                                        )}
                                    </Label>
                                    <PasswordInput
                                        id={`cred-token-${item.provider}`}
                                        placeholder={
                                            item.has_credentials
                                                ? 'Leave blank to keep existing'
                                                : 'Enter Twilio Auth Token'
                                        }
                                        value={form.data.credentials.auth_token}
                                        onChange={(e) =>
                                            form.setData('credentials', {
                                                ...form.data.credentials,
                                                auth_token: e.target.value,
                                            })
                                        }
                                    />
                                </div>
                                <AppInput
                                    label="From Number"
                                    placeholder="+1234567890"
                                    value={form.data.credentials.from_number}
                                    onChange={(e) =>
                                        form.setData('credentials', {
                                            ...form.data.credentials,
                                            from_number: e.target.value,
                                        })
                                    }
                                />
                            </>
                        ) : item.provider === 'openexchangerates' ? (
                            <div className="grid gap-2 sm:col-span-2">
                                <Label htmlFor={`cred-app-id-${item.provider}`}>
                                    {t('settings.api_credentials.label_app_id')}
                                </Label>
                                <PasswordInput
                                    id={`cred-app-id-${item.provider}`}
                                    placeholder={
                                        item.has_credentials
                                            ? 'Leave blank to keep existing'
                                            : 'Enter OpenExchangeRates App ID'
                                    }
                                    value={form.data.credentials.app_id}
                                    onChange={(e) =>
                                        form.setData('credentials', {
                                            ...form.data.credentials,
                                            app_id: e.target.value,
                                        })
                                    }
                                />
                            </div>
                        ) : (
                            <div className="grid gap-2">
                                <Label htmlFor={`cred-file-${item.provider}`}>
                                    {t(
                                        'settings.api_credentials.label_service_account_json',
                                    )}
                                </Label>
                                <Input
                                    id={`cred-file-${item.provider}`}
                                    type="file"
                                    accept=".json,application/json"
                                    onChange={(e) =>
                                        form.setData(
                                            'credentials_file',
                                            e.target.files?.[0] ?? null,
                                        )
                                    }
                                />
                                <InputError
                                    message={form.errors.credentials_file}
                                />
                            </div>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <label className="flex items-center gap-2 text-sm">
                            <Checkbox
                                checked={form.data.is_active}
                                onCheckedChange={(checked) =>
                                    form.setData('is_active', Boolean(checked))
                                }
                            />
                            <span>
                                {t(
                                    'settings.api_credentials.label_enable_integration',
                                    { provider: item.provider },
                                )}
                            </span>
                        </label>

                        <AppButton
                            type="submit"
                            loading={form.processing}
                            icon={<Upload />}
                        >
                            {t('settings.api_credentials.btn_save_credentials')}
                        </AppButton>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

export function ApiCredentialsTab({
    credentials,
}: {
    credentials: ApiCredentialItem[];
}) {
    return (
        <div className="space-y-4">
            {credentials.map((item) => (
                <ApiCredentialCard key={item.provider} item={item} />
            ))}
        </div>
    );
}
