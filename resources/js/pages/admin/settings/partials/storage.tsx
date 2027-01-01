import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useTranslation } from 'react-i18next';

export type StorageSettingsData = {
    storage_driver: string;
    r2_account_id: string;
    r2_access_key_id: string;
    r2_secret_access_key: string;
    has_r2_secret?: boolean;
    r2_bucket: string;
    r2_endpoint: string;
    r2_public_url: string;
    r2_use_path_style: boolean;
    s3_access_key_id: string;
    s3_secret_access_key: string;
    has_s3_secret?: boolean;
    s3_region: string;
    s3_bucket: string;
    s3_endpoint: string;
    s3_public_url: string;
    s3_use_path_style: boolean;
    do_access_key_id: string;
    do_secret_access_key: string;
    has_do_secret?: boolean;
    do_region: string;
    do_bucket: string;
    do_endpoint: string;
    do_public_url: string;
    do_use_path_style: boolean;
};

type Props = {
    data: StorageSettingsData;
    errors: Partial<Record<keyof StorageSettingsData, string>>;
    onChange: <K extends keyof StorageSettingsData>(
        key: K,
        value: StorageSettingsData[K],
    ) => void;
};

export function StorageSettingsTab({ data, errors, onChange }: Props) {
    const { t } = useTranslation('admin');
    return (
        <Card>
            <CardHeader>
                <CardTitle>{t('settings.storage.title')}</CardTitle>
                <CardDescription>
                    {t('settings.storage.subtitle')}
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2 sm:max-w-xs">
                    <AppSelect
                        label={t('settings.storage.label_storage_driver')}
                        value={data.storage_driver}
                        onValueChange={(value) =>
                            onChange('storage_driver', value)
                        }
                        options={[
                            {
                                value: 'local',
                                label: 'Local Disk (storage/app)',
                            },
                            { value: 'r2', label: 'Cloudflare R2' },
                            { value: 's3', label: 'AWS S3' },
                            { value: 'spaces', label: 'DigitalOcean Spaces' },
                        ]}
                        error={errors.storage_driver}
                    />
                </div>

                {data.storage_driver === 'r2' && (
                    <>
                        <AppInput
                            label={t('settings.storage.label_r2_account_id')}
                            placeholder="e.g. a1b2c3d4e5f6..."
                            value={data.r2_account_id}
                            onChange={(e) =>
                                onChange('r2_account_id', e.target.value)
                            }
                            error={errors.r2_account_id}
                        />
                        <AppInput
                            label={t('settings.storage.label_r2_bucket')}
                            placeholder="maidora-media"
                            value={data.r2_bucket}
                            onChange={(e) =>
                                onChange('r2_bucket', e.target.value)
                            }
                            error={errors.r2_bucket}
                        />
                        <AppInput
                            label={t('settings.storage.label_r2_access_key')}
                            placeholder="Access Key ID"
                            value={data.r2_access_key_id}
                            onChange={(e) =>
                                onChange('r2_access_key_id', e.target.value)
                            }
                            error={errors.r2_access_key_id}
                        />
                        <div className="grid gap-2">
                            <Label htmlFor="r2-secret-key">
                                {t('settings.storage.label_r2_secret_key')}
                            </Label>
                            <PasswordInput
                                id="r2-secret-key"
                                className="h-10 rounded-[10px]"
                                value={data.r2_secret_access_key}
                                placeholder={
                                    data.has_r2_secret
                                        ? 'Leave blank to keep existing secret'
                                        : 'Enter R2 Secret Access Key'
                                }
                                onChange={(e) =>
                                    onChange(
                                        'r2_secret_access_key',
                                        e.target.value,
                                    )
                                }
                            />
                            <InputError message={errors.r2_secret_access_key} />
                        </div>
                        <AppInput
                            label={t('settings.storage.label_r2_endpoint')}
                            placeholder="https://<account_id>.r2.cloudflarestorage.com"
                            value={data.r2_endpoint}
                            onChange={(e) =>
                                onChange('r2_endpoint', e.target.value)
                            }
                            error={errors.r2_endpoint}
                        />
                        <AppInput
                            label={t('settings.storage.label_r2_public_url')}
                            placeholder="https://media.yourdomain.com"
                            value={data.r2_public_url}
                            onChange={(e) =>
                                onChange('r2_public_url', e.target.value)
                            }
                            error={errors.r2_public_url}
                        />
                        <div className="flex items-center gap-2 sm:col-span-2">
                            <Checkbox
                                id="r2-use-path-style"
                                checked={data.r2_use_path_style}
                                onCheckedChange={(checked) =>
                                    onChange(
                                        'r2_use_path_style',
                                        checked === true,
                                    )
                                }
                            />
                            <Label
                                htmlFor="r2-use-path-style"
                                className="text-sm font-normal"
                            >
                                {t('settings.storage.checkbox_r2_path_style')}
                            </Label>
                        </div>
                    </>
                )}

                {data.storage_driver === 's3' && (
                    <>
                        <AppInput
                            label={t('settings.storage.label_s3_region')}
                            placeholder="us-east-1"
                            value={data.s3_region}
                            onChange={(e) =>
                                onChange('s3_region', e.target.value)
                            }
                            error={errors.s3_region}
                        />
                        <AppInput
                            label={t('settings.storage.label_s3_bucket')}
                            placeholder="maidora-media"
                            value={data.s3_bucket}
                            onChange={(e) =>
                                onChange('s3_bucket', e.target.value)
                            }
                            error={errors.s3_bucket}
                        />
                        <AppInput
                            label={t('settings.storage.label_s3_access_key')}
                            placeholder="Access Key ID"
                            value={data.s3_access_key_id}
                            onChange={(e) =>
                                onChange('s3_access_key_id', e.target.value)
                            }
                            error={errors.s3_access_key_id}
                        />
                        <div className="grid gap-2">
                            <Label htmlFor="s3-secret-key">
                                {t('settings.storage.label_s3_secret_key')}
                            </Label>
                            <PasswordInput
                                id="s3-secret-key"
                                className="h-10 rounded-[10px]"
                                value={data.s3_secret_access_key}
                                placeholder={
                                    data.has_s3_secret
                                        ? 'Leave blank to keep existing secret'
                                        : 'Enter AWS Secret Access Key'
                                }
                                onChange={(e) =>
                                    onChange(
                                        's3_secret_access_key',
                                        e.target.value,
                                    )
                                }
                            />
                            <InputError message={errors.s3_secret_access_key} />
                        </div>
                        <AppInput
                            label={t('settings.storage.label_s3_endpoint')}
                            placeholder="https://s3.us-east-1.amazonaws.com"
                            value={data.s3_endpoint}
                            onChange={(e) =>
                                onChange('s3_endpoint', e.target.value)
                            }
                            error={errors.s3_endpoint}
                        />
                        <AppInput
                            label={t('settings.storage.label_s3_public_url')}
                            placeholder="https://cdn.yourdomain.com"
                            value={data.s3_public_url}
                            onChange={(e) =>
                                onChange('s3_public_url', e.target.value)
                            }
                            error={errors.s3_public_url}
                        />
                        <div className="flex items-center gap-2 sm:col-span-2">
                            <Checkbox
                                id="s3-use-path-style"
                                checked={data.s3_use_path_style}
                                onCheckedChange={(checked) =>
                                    onChange(
                                        's3_use_path_style',
                                        checked === true,
                                    )
                                }
                            />
                            <Label
                                htmlFor="s3-use-path-style"
                                className="text-sm font-normal"
                            >
                                {t('settings.storage.checkbox_r2_path_style')}
                            </Label>
                        </div>
                    </>
                )}

                {data.storage_driver === 'spaces' && (
                    <>
                        <AppInput
                            label={t('settings.storage.label_spaces_region')}
                            placeholder="nyc3"
                            value={data.do_region}
                            onChange={(e) =>
                                onChange('do_region', e.target.value)
                            }
                            error={errors.do_region}
                        />
                        <AppInput
                            label={t('settings.storage.label_spaces_bucket')}
                            placeholder="maidora-space"
                            value={data.do_bucket}
                            onChange={(e) =>
                                onChange('do_bucket', e.target.value)
                            }
                            error={errors.do_bucket}
                        />
                        <AppInput
                            label={t(
                                'settings.storage.label_spaces_access_key',
                            )}
                            placeholder="Spaces Key"
                            value={data.do_access_key_id}
                            onChange={(e) =>
                                onChange('do_access_key_id', e.target.value)
                            }
                            error={errors.do_access_key_id}
                        />
                        <div className="grid gap-2">
                            <Label htmlFor="do-secret-key">
                                {t('settings.storage.label_spaces_secret_key')}
                            </Label>
                            <PasswordInput
                                id="do-secret-key"
                                className="h-10 rounded-[10px]"
                                value={data.do_secret_access_key}
                                placeholder={
                                    data.has_do_secret
                                        ? 'Leave blank to keep existing secret'
                                        : 'Enter Spaces Secret Key'
                                }
                                onChange={(e) =>
                                    onChange(
                                        'do_secret_access_key',
                                        e.target.value,
                                    )
                                }
                            />
                            <InputError message={errors.do_secret_access_key} />
                        </div>
                        <AppInput
                            label={t('settings.storage.label_spaces_endpoint')}
                            placeholder="https://nyc3.digitaloceanspaces.com"
                            value={data.do_endpoint}
                            onChange={(e) =>
                                onChange('do_endpoint', e.target.value)
                            }
                            error={errors.do_endpoint}
                        />
                        <AppInput
                            label={t(
                                'settings.storage.label_spaces_public_url',
                            )}
                            placeholder="https://maidora-space.nyc3.cdn.digitaloceanspaces.com"
                            value={data.do_public_url}
                            onChange={(e) =>
                                onChange('do_public_url', e.target.value)
                            }
                            error={errors.do_public_url}
                        />
                        <div className="flex items-center gap-2 sm:col-span-2">
                            <Checkbox
                                id="do-use-path-style"
                                checked={data.do_use_path_style}
                                onCheckedChange={(checked) =>
                                    onChange(
                                        'do_use_path_style',
                                        checked === true,
                                    )
                                }
                            />
                            <Label
                                htmlFor="do-use-path-style"
                                className="text-sm font-normal"
                            >
                                {t('settings.storage.checkbox_r2_path_style')}
                            </Label>
                        </div>
                    </>
                )}
            </CardContent>
        </Card>
    );
}
