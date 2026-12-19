import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import InputError from '@/components/input-error';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type PackRow = {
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

type PackFormState = {
    name: string;
    description: string;
    visit_count: number;
    duration_minutes: number;
    validity_days: number;
    price: number;
    original_price: number;
    is_active: boolean;
};

const DEFAULT_PACK_FORM: PackFormState = {
    name: '',
    description: '',
    visit_count: 3,
    duration_minutes: 60,
    validity_days: 30,
    price: 99,
    original_price: 897,
    is_active: true,
};

export default function AdminPacksIndex({ packs }: { packs: PackRow[] }) {
    const [editingId, setEditingId] = useState<number | null>(null);

    const form = useForm<PackFormState>(DEFAULT_PACK_FORM);

    function startEdit(pack: PackRow) {
        setEditingId(pack.id);
        form.setData({
            name: pack.name,
            description: pack.description ?? '',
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
            <Head title="Service Packs" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Service Packs
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Manage multi-visit starter packs and passes for
                        customers.
                    </p>
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                {editingId !== null
                                    ? 'Edit Service Pack'
                                    : 'Create Service Pack'}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-3">
                                <AppInput
                                    label="Name"
                                    value={form.data.name}
                                    onChange={(e) =>
                                        form.setData('name', e.target.value)
                                    }
                                    error={form.errors.name}
                                    required
                                />
                                <div className="grid gap-2">
                                    <Label htmlFor="description">
                                        Description
                                    </Label>
                                    <Textarea
                                        id="description"
                                        rows={3}
                                        value={form.data.description}
                                        onChange={(e) =>
                                            form.setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Describe what this pack includes..."
                                        aria-invalid={Boolean(
                                            form.errors.description,
                                        )}
                                    />
                                    <InputError
                                        message={form.errors.description}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <AppInput
                                        label="Visits"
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
                                        label="Duration (min)"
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
                                        label="Validity (days)"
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
                                        label="Price (₹)"
                                        type="number"
                                        min={0}
                                        value={form.data.price}
                                        onChange={(e) =>
                                            form.setData(
                                                'price',
                                                Number(e.target.value),
                                            )
                                        }
                                        error={form.errors.price}
                                    />
                                    <AppInput
                                        label="Original Price (₹)"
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
                                            form.setData(
                                                'is_active',
                                                checked === true,
                                            )
                                        }
                                    />
                                    <Label htmlFor="is_active">Active</Label>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <AppButton
                                        type="submit"
                                        className="w-full"
                                        loading={form.processing}
                                        icon={
                                            editingId !== null ? (
                                                <Save />
                                            ) : (
                                                <Plus />
                                            )
                                        }
                                    >
                                        {editingId !== null
                                            ? 'Save Changes'
                                            : 'Create Pack'}
                                    </AppButton>
                                    {editingId !== null && (
                                        <AppButton
                                            type="button"
                                            variant="outline"
                                            className="w-full"
                                            onClick={cancelEdit}
                                        >
                                            Cancel Editing
                                        </AppButton>
                                    )}
                                </div>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Service Packs</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {packs.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    No service packs yet.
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
                                                <p className="font-medium">
                                                    {pack.name}
                                                </p>
                                                {!pack.is_active && (
                                                    <span className="text-xs text-muted-foreground">
                                                        Inactive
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
                                                {pack.validity_days} days · ₹
                                                {pack.price}
                                                {pack.original_price !==
                                                    null &&
                                                    pack.original_price >
                                                        pack.price && (
                                                        <span className="ml-1 line-through">
                                                            ₹
                                                            {
                                                                pack.original_price
                                                            }
                                                        </span>
                                                    )}
                                            </p>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-1">
                                            <AppButton
                                                size="icon"
                                                variant="ghost"
                                                aria-label="Edit pack"
                                                onClick={() =>
                                                    startEdit(pack)
                                                }
                                            >
                                                <Pencil className="size-4" />
                                            </AppButton>
                                            <AppAlertDialog
                                                title="Delete service pack?"
                                                description={`Are you sure you want to delete "${pack.name}"? This action cannot be undone.`}
                                                onConfirm={() => {
                                                    if (
                                                        editingId === pack.id
                                                    ) {
                                                        cancelEdit();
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
                                                        aria-label="Delete pack"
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
                </div>
            </div>
        </>
    );
}
