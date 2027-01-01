import type { InertiaFormProps } from '@inertiajs/react';
import { Plus, Save } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import {
    AppLocaleTabs,
    type TranslatableValue,
} from '@/components/app-locale-tabs';
import InputError from '@/components/input-error';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { SupportedLocale } from '@/i18n';

export type PackFormData = {
    name: TranslatableValue;
    description: TranslatableValue;
    visit_count: number;
    duration_minutes: number;
    validity_days: number;
    price: number;
    original_price: number;
    is_active: boolean;
};

export const DEFAULT_PACK_FORM: PackFormData = {
    name: { en: '', hi: '' },
    description: { en: '', hi: '' },
    visit_count: 3,
    duration_minutes: 60,
    validity_days: 30,
    price: 99,
    original_price: 897,
    is_active: true,
};

type Props = {
    form: InertiaFormProps<PackFormData>;
    editingId: number | null;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    onReset: () => void;
};

export function PackFormPartial({ form, editingId, onSubmit, onReset }: Props) {
    const { t } = useTranslation('admin');
    const [activeLocale, setActiveLocale] = useState<SupportedLocale>('en');

    const nameError =
        (form.errors as Record<string, string | undefined>)[
            `name.${activeLocale}`
        ] ??
        (form.errors as Record<string, string | undefined>)['name.en'] ??
        form.errors.name;
    const descError =
        (form.errors as Record<string, string | undefined>)[
            `description.${activeLocale}`
        ] ?? form.errors.description;

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
                <CardTitle>
                    {editingId !== null
                        ? t('packs.edit_title')
                        : t('packs.create_title')}
                </CardTitle>
                <AppLocaleTabs
                    value={activeLocale}
                    onChange={setActiveLocale}
                />
            </CardHeader>
            <CardContent>
                <form onSubmit={onSubmit} className="space-y-3">
                    <AppInput
                        label={`${t('packs.label_name')} (${activeLocale.toUpperCase()})`}
                        value={form.data.name[activeLocale] ?? ''}
                        onChange={(e) =>
                            form.setData('name', {
                                ...form.data.name,
                                [activeLocale]: e.target.value,
                            })
                        }
                        error={nameError}
                        required={activeLocale === 'en'}
                    />
                    <div className="grid gap-2">
                        <Label htmlFor="description">
                            {`${t('packs.label_description')} (${activeLocale.toUpperCase()})`}
                        </Label>
                        <Textarea
                            id="description"
                            rows={3}
                            value={form.data.description[activeLocale] ?? ''}
                            onChange={(e) =>
                                form.setData('description', {
                                    ...form.data.description,
                                    [activeLocale]: e.target.value,
                                })
                            }
                            placeholder={t('packs.placeholder_description')}
                            aria-invalid={Boolean(descError)}
                        />
                        <InputError message={descError} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <AppInput
                            label={t('packs.label_visits')}
                            type="number"
                            min={1}
                            value={form.data.visit_count}
                            onChange={(e) =>
                                form.setData(
                                    'visit_count',
                                    Number(e.target.value),
                                )
                            }
                            error={form.errors.visit_count}
                        />
                        <AppInput
                            label={t('packs.label_duration')}
                            type="number"
                            min={15}
                            value={form.data.duration_minutes}
                            onChange={(e) =>
                                form.setData(
                                    'duration_minutes',
                                    Number(e.target.value),
                                )
                            }
                            error={form.errors.duration_minutes}
                        />
                        <AppInput
                            label={t('packs.label_validity')}
                            type="number"
                            min={1}
                            value={form.data.validity_days}
                            onChange={(e) =>
                                form.setData(
                                    'validity_days',
                                    Number(e.target.value),
                                )
                            }
                            error={form.errors.validity_days}
                        />
                        <AppInput
                            label={t('packs.label_price')}
                            type="number"
                            min={0}
                            value={form.data.price}
                            onChange={(e) =>
                                form.setData('price', Number(e.target.value))
                            }
                            error={form.errors.price}
                        />
                        <AppInput
                            label={t('packs.label_original_price')}
                            type="number"
                            min={0}
                            value={form.data.original_price}
                            onChange={(e) =>
                                form.setData(
                                    'original_price',
                                    Number(e.target.value),
                                )
                            }
                            error={form.errors.original_price}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="is_active"
                            checked={form.data.is_active}
                            onCheckedChange={(checked) =>
                                form.setData('is_active', checked === true)
                            }
                        />
                        <Label htmlFor="is_active">
                            {t('packs.label_active')}
                        </Label>
                    </div>
                    <div className="flex flex-col gap-2">
                        <AppButton
                            type="submit"
                            className="w-full"
                            loading={form.processing}
                            icon={editingId !== null ? <Save /> : <Plus />}
                        >
                            {editingId !== null
                                ? t('packs.btn_save_changes')
                                : t('packs.btn_create_pack')}
                        </AppButton>
                        {editingId !== null && (
                            <AppButton
                                type="button"
                                variant="outline"
                                className="w-full"
                                onClick={onReset}
                            >
                                {t('packs.btn_cancel_editing')}
                            </AppButton>
                        )}
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
