import { router } from '@inertiajs/react';
import { Pencil, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export type PackItem = {
    id: number;
    name: string;
    description: string | null;
    visit_count: number;
    duration_minutes: number;
    validity_days: number;
    price: number;
    original_price: number | null;
    is_active: boolean;
};

type Props = {
    packs: PackItem[];
    editingId: number | null;
    onEdit: (pack: PackItem) => void;
    onCancelEdit: () => void;
};

export function PackListPartial({
    packs,
    editingId,
    onEdit,
    onCancelEdit,
}: Props) {
    const { t } = useTranslation('admin');

    return (
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>{t('packs.title')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                {packs.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        {t('packs.empty')}
                    </p>
                ) : (
                    packs.map((pack) => (
                        <div
                            key={pack.id}
                            className={`flex items-center justify-between gap-4 rounded-lg border p-3 text-sm ${
                                editingId === pack.id
                                    ? 'border-primary/40 bg-secondary/50'
                                    : ''
                            }`}
                        >
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <p className="font-medium">{pack.name}</p>
                                    {!pack.is_active && (
                                        <span className="text-xs text-muted-foreground">
                                            {t('packs.inactive')}
                                        </span>
                                    )}
                                </div>
                                {pack.description && (
                                    <p className="text-xs text-muted-foreground">
                                        {pack.description}
                                    </p>
                                )}
                                <p className="text-xs text-muted-foreground">
                                    {pack.visit_count} visits ·{' '}
                                    {pack.duration_minutes} min ·{' '}
                                    {pack.validity_days} days · ₹{pack.price}
                                    {pack.original_price !== null &&
                                        pack.original_price > pack.price && (
                                            <span className="ml-1 line-through">
                                                ₹{pack.original_price}
                                            </span>
                                        )}
                                </p>
                            </div>
                            <div className="flex shrink-0 items-center gap-1">
                                <AppButton
                                    size="icon"
                                    variant="ghost"
                                    aria-label={t('packs.aria_edit')}
                                    onClick={() => onEdit(pack)}
                                >
                                    <Pencil className="size-4" />
                                </AppButton>
                                <AppAlertDialog
                                    title={t('packs.delete_title')}
                                    description={t('packs.delete_confirm', {
                                        name: pack.name,
                                    })}
                                    onConfirm={() => {
                                        if (editingId === pack.id) {
                                            onCancelEdit();
                                        }
                                        router.delete(
                                            `/admin/packs/${pack.id}`,
                                            {
                                                preserveScroll: true,
                                            },
                                        );
                                    }}
                                    trigger={
                                        <AppButton
                                            size="icon"
                                            variant="ghost"
                                            aria-label={t('packs.aria_delete')}
                                            className="text-destructive hover:bg-destructive/10 hover:text-destructive active:bg-destructive/20"
                                        >
                                            <Trash2 className="size-4" />
                                        </AppButton>
                                    }
                                />
                            </div>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}
