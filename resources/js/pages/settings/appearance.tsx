import { Head, useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import InputError from '@/components/input-error';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
    type Appearance as ThemeMode,
    applyAppearanceTokens,
    useAppearance,
} from '@/hooks/use-appearance';
import {
    edit as editAppearance,
    update as updateAppearanceRoute,
} from '@/routes/appearance';

type AppearanceProps = {
    appearance: {
        primary_color: string;
        secondary_color: string;
        radius: string;
        theme: ThemeMode;
    };
};

const RADIUS_OPTIONS = [
    { label: 'Sharp (0rem)', value: '0rem' },
    { label: 'Subtle (0.25rem)', value: '0.25rem' },
    { label: 'Medium (0.5rem)', value: '0.5rem' },
    { label: 'Default (0.625rem)', value: '0.625rem' },
    { label: 'Rounded (0.75rem)', value: '0.75rem' },
    { label: 'Pill (1rem)', value: '1rem' },
];

const THEME_OPTIONS: Array<{ label: string; value: ThemeMode }> = [
    { label: 'Light', value: 'light' },
    { label: 'Dark', value: 'dark' },
    { label: 'System', value: 'system' },
];

export default function Appearance({ appearance }: AppearanceProps) {
    const { updateAppearance } = useAppearance();
    const { t } = useTranslation('admin');

    const { data, setData, put, processing, errors, recentlySuccessful } =
        useForm({
            primary_color: appearance.primary_color,
            secondary_color: appearance.secondary_color,
            radius: appearance.radius,
            theme: appearance.theme,
        });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        put(updateAppearanceRoute.url(), {
            preserveScroll: true,
            onSuccess: () => {
                updateAppearance(data.theme);
                applyAppearanceTokens(data);
            },
        });
    }

    return (
        <>
            <Head title={t('appearance.title')} />

            <h1 className="sr-only">{t('appearance.title')}</h1>

            <Card>
                <CardHeader>
                    <CardTitle>{t('appearance.title')}</CardTitle>
                    <CardDescription>
                        {t('appearance.subtitle')}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="primary_color">
                                    {t('appearance.primary_color')}
                                </Label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        aria-label="Pick primary color"
                                        value={data.primary_color}
                                        onChange={(e) =>
                                            setData(
                                                'primary_color',
                                                e.target.value,
                                            )
                                        }
                                        className="h-10 w-12 cursor-pointer rounded-[10px] border border-input bg-transparent p-1"
                                    />
                                    <AppInput
                                        id="primary_color"
                                        value={data.primary_color}
                                        onChange={(e) =>
                                            setData(
                                                'primary_color',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="#14532d"
                                        containerClassName="flex-1"
                                        required
                                    />
                                </div>
                                <InputError message={errors.primary_color} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="secondary_color">
                                    {t('appearance.secondary_color')}
                                </Label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        aria-label="Pick secondary color"
                                        value={data.secondary_color}
                                        onChange={(e) =>
                                            setData(
                                                'secondary_color',
                                                e.target.value,
                                            )
                                        }
                                        className="h-10 w-12 cursor-pointer rounded-[10px] border border-input bg-transparent p-1"
                                    />
                                    <AppInput
                                        id="secondary_color"
                                        value={data.secondary_color}
                                        onChange={(e) =>
                                            setData(
                                                'secondary_color',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="#f4f4f5"
                                        containerClassName="flex-1"
                                        required
                                    />
                                </div>
                                <InputError message={errors.secondary_color} />
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <AppSelect
                                id="radius"
                                label={t('appearance.border_radius')}
                                value={data.radius}
                                onValueChange={(value) =>
                                    setData('radius', value)
                                }
                                options={RADIUS_OPTIONS}
                                error={errors.radius}
                            />

                            <div className="grid gap-2">
                                <Label>{t('appearance.theme_mode')}</Label>
                                <div className="inline-flex h-10 gap-1 rounded-[10px] bg-muted p-1">
                                    {THEME_OPTIONS.map((option) => (
                                        <button
                                            key={option.value}
                                            type="button"
                                            onClick={() => {
                                                setData('theme', option.value);
                                                updateAppearance(option.value);
                                            }}
                                            className={`flex-1 rounded-md px-3 text-sm font-medium transition-colors duration-150 ${
                                                data.theme === option.value
                                                    ? 'bg-background text-foreground shadow-xs'
                                                    : 'text-muted-foreground hover:text-foreground'
                                            }`}
                                        >
                                            {t(`appearance.${option.value}`)}
                                        </button>
                                    ))}
                                </div>
                                <InputError message={errors.theme} />
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
                            {recentlySuccessful && (
                                <span className="text-xs font-medium text-muted-foreground">
                                    {t('appearance.saved')}
                                </span>
                            )}
                            <AppButton
                                type="submit"
                                loading={processing}
                                icon={<Save />}
                            >
                                {t('appearance.save')}
                            </AppButton>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </>
    );
}

Appearance.layout = {
    breadcrumbs: [
        {
            title: 'Appearance settings',
            href: editAppearance(),
        },
    ],
};
