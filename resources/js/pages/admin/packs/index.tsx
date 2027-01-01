import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    DEFAULT_PACK_FORM,
    type PackFormData,
    PackFormPartial,
} from './partials/pack-form';
import { type PackItem, PackListPartial } from './partials/pack-list';

export default function AdminPacksIndex({ packs }: { packs: PackItem[] }) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const { t } = useTranslation('admin');

    const form = useForm<PackFormData>(DEFAULT_PACK_FORM);

    function startEdit(
        pack: PackItem & {
            name_translations?: Record<string, string>;
            description_translations?: Record<string, string>;
        },
    ) {
        setEditingId(pack.id);
        form.setData({
            name: {
                en: pack.name_translations?.en ?? pack.name ?? '',
                hi: pack.name_translations?.hi ?? '',
            },
            description: {
                en: pack.description_translations?.en ?? pack.description ?? '',
                hi: pack.description_translations?.hi ?? '',
            },
            visit_count: pack.visit_count,
            duration_minutes: pack.duration_minutes,
            validity_days: pack.validity_days,
            price: pack.price,
            original_price: pack.original_price ?? 0,
            is_active: pack.is_active,
        });
        form.clearErrors();
    }

    function cancelEdit() {
        setEditingId(null);
        form.setData(DEFAULT_PACK_FORM);
        form.clearErrors();
    }

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingId !== null) {
            form.put(`/admin/packs/${editingId}`, {
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            });

            return;
        }

        form.post('/admin/packs', {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    }

    return (
        <>
            <Head title={t('packs.title')} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {t('packs.title')}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {t('packs.subtitle')}
                    </p>
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-3">
                    <PackFormPartial
                        form={form}
                        editingId={editingId}
                        onSubmit={submit}
                        onReset={cancelEdit}
                    />

                    <PackListPartial
                        packs={packs}
                        editingId={editingId}
                        onEdit={startEdit}
                        onCancelEdit={cancelEdit}
                    />
                </div>
            </div>
        </>
    );
}
