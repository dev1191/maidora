import { router, useForm } from '@inertiajs/react';
import { Image as ImageIcon, Pencil, Plus, Save } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppUploader } from '@/components/app-uploader';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    store as storeAddon,
    toggle as toggleAddon,
    update as updateAddon,
} from '@/routes/admin/catalog/addons';

export type AddonItem = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    price: string;
    currency: string;
    duration_delta_minutes: number;
    active: boolean;
    image_url?: string | null;
};

const DEFAULT_ADDON_FORM = {
    name: '',
    price: '150',
    duration_delta_minutes: '15',
    image: null as File | null,
};

export function AddonPartial({ addons }: { addons: AddonItem[] }) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const addonForm = useForm(DEFAULT_ADDON_FORM);

    const editingAddon =
        editingId !== null
            ? (addons.find((addon) => addon.id === editingId) ?? null)
            : null;

    function startEdit(addon: AddonItem) {
        setEditingId(addon.id);
        addonForm.setData({
            name: addon.name,
            price: String(addon.price),
            duration_delta_minutes: String(addon.duration_delta_minutes),
            image: null,
        });
        addonForm.clearErrors();
    }

    function cancelEdit() {
        setEditingId(null);
        addonForm.setData(DEFAULT_ADDON_FORM);
        addonForm.clearErrors();
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingAddon) {
            addonForm.transform((data) => ({
                name: data.name,
                price: data.price,
                duration_delta_minutes: data.duration_delta_minutes,
                ...(data.image instanceof File ? { image: data.image } : {}),
                _method: 'put',
            }));
            addonForm.post(updateAddon.url(editingAddon.id), {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            });
            return;
        }

        addonForm.transform((data) => ({
            name: data.name,
            price: data.price,
            duration_delta_minutes: data.duration_delta_minutes,
            ...(data.image instanceof File ? { image: data.image } : {}),
        }));
        addonForm.post(storeAddon().url, {
            preserveScroll: true,
            onSuccess: () => cancelEdit(),
        });
    }

    return (
        <div className="grid gap-6 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle>
                        {editingAddon
                            ? `Edit ${editingAddon.name}`
                            : 'Add Add-on'}
                    </CardTitle>
                    <CardDescription>
                        {editingAddon
                            ? 'Update add-on price, duration delta, or image.'
                            : 'Create optional extras with price and duration adjustments.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <AppInput
                            id="addon-name"
                            label="Name"
                            value={addonForm.data.name}
                            onChange={(e) =>
                                addonForm.setData('name', e.target.value)
                            }
                            error={addonForm.errors.name}
                            required
                        />
                        <div className="grid grid-cols-2 gap-3">
                            <AppInput
                                id="addon-price"
                                label="Price"
                                value={addonForm.data.price}
                                onChange={(e) =>
                                    addonForm.setData('price', e.target.value)
                                }
                                error={addonForm.errors.price}
                                required
                            />
                            <AppInput
                                id="addon-duration"
                                label="Duration +mins"
                                type="number"
                                value={addonForm.data.duration_delta_minutes}
                                onChange={(e) =>
                                    addonForm.setData(
                                        'duration_delta_minutes',
                                        e.target.value,
                                    )
                                }
                                error={addonForm.errors.duration_delta_minutes}
                                required
                            />
                        </div>
                        <AppUploader
                            id="addon-image"
                            label="Image (optional)"
                            accept="image/jpeg,image/png,image/webp"
                            description="JPG, PNG or WEBP"
                            value={
                                addonForm.data.image ??
                                editingAddon?.image_url ??
                                null
                            }
                            onChange={(file) =>
                                addonForm.setData('image', file)
                            }
                            error={addonForm.errors.image}
                        />
                        <div className="flex flex-col gap-2">
                            <AppButton
                                type="submit"
                                className="w-full"
                                loading={addonForm.processing}
                                icon={editingAddon ? <Save /> : <Plus />}
                            >
                                {editingAddon ? 'Save Add-on' : 'Create Add-on'}
                            </AppButton>
                            {editingAddon && (
                                <AppButton
                                    type="button"
                                    variant="destructive"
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
                    <CardTitle>Add-ons</CardTitle>
                    <CardDescription>
                        Optional extras available during booking.
                    </CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border">
                    {addons.length === 0 ? (
                        <div className="py-10 text-center text-sm text-muted-foreground">
                            No add-ons yet. Add an extra on the left to offer it
                            in checkout.
                        </div>
                    ) : (
                        addons.map((addon) => {
                            const isEditing = editingAddon?.id === addon.id;

                            return (
                                <div
                                    key={addon.id}
                                    className={`flex flex-wrap items-center justify-between gap-3 py-3 text-sm ${
                                        isEditing
                                            ? 'rounded-[10px] bg-secondary/50 px-3'
                                            : ''
                                    }`}
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <Avatar className="size-10 rounded-lg border border-border">
                                            {addon.image_url && (
                                                <AvatarImage
                                                    src={addon.image_url}
                                                    alt={addon.name}
                                                    className="object-cover"
                                                />
                                            )}
                                            <AvatarFallback className="rounded-lg">
                                                <ImageIcon className="size-4 text-muted-foreground" />
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0 space-y-1">
                                            <p className="truncate font-medium">
                                                {addon.name}
                                            </p>
                                            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground tabular-nums">
                                                <span>
                                                    {addon.currency}{' '}
                                                    {addon.price}
                                                </span>
                                                <span>
                                                    +
                                                    {
                                                        addon.duration_delta_minutes
                                                    }{' '}
                                                    mins
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <StatusBadge
                                            status={
                                                addon.active
                                                    ? 'active'
                                                    : 'offline'
                                            }
                                        />
                                        <AppButton
                                            type="button"
                                            size="icon"
                                            variant={
                                                isEditing ? 'default' : 'ghost'
                                            }
                                            onClick={() => startEdit(addon)}
                                            aria-label={`Edit ${addon.name}`}
                                        >
                                            <Pencil className="size-4" />
                                        </AppButton>
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                                router.patch(
                                                    toggleAddon.url(addon.id),
                                                    {},
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            Toggle
                                        </AppButton>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
