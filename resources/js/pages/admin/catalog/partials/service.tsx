import { router, useForm } from '@inertiajs/react';
import { Image as ImageIcon, Pencil, Plus, Save, Upload } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { AppUploader } from '@/components/app-uploader';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
    image as uploadServiceImage,
    store as storeService,
    toggle as toggleService,
    update as updateService,
} from '@/routes/admin/catalog/services';
import type { CategoryItem } from './category';

export type ServiceItem = {
    id: number;
    category_id: number;
    category_name: string | null;
    name: string;
    slug: string;
    description: string | null;
    included_items?: string[];
    excluded_items?: string[];
    active: boolean;
    requires_skill: boolean;
    default_duration_minutes: number;
    pricing_model: string;
    packages_count: number;
    image_url?: string | null;
};

export function ServicePartial({
    categories,
    services,
}: {
    categories: CategoryItem[];
    services: ServiceItem[];
}) {
    const defaultCategoryId = String(categories[0]?.id ?? '');
    const [editingId, setEditingId] = useState<number | null>(null);

    const serviceForm = useForm({
        category_id: defaultCategoryId,
        name: '',
        description: '',
        included_items_text: '',
        excluded_items_text: '',
        default_duration_minutes: '60',
        pricing_model: 'package',
        requires_skill: false,
        image: null as File | null,
    });

    const editingService =
        editingId !== null
            ? (services.find((srv) => srv.id === editingId) ?? null)
            : null;

    const categoryOptions = categories.map((category) => ({
        label: category.name,
        value: String(category.id),
    }));

    function startEdit(service: ServiceItem) {
        setEditingId(service.id);
        serviceForm.setData({
            category_id: String(service.category_id),
            name: service.name,
            description: service.description ?? '',
            included_items_text: (service.included_items ?? []).join('\n'),
            excluded_items_text: (service.excluded_items ?? []).join('\n'),
            default_duration_minutes: String(service.default_duration_minutes),
            pricing_model: service.pricing_model,
            requires_skill: service.requires_skill,
            image: null,
        });
        serviceForm.clearErrors();
    }

    function cancelEdit() {
        setEditingId(null);
        serviceForm.setData({
            category_id: defaultCategoryId,
            name: '',
            description: '',
            included_items_text: '',
            excluded_items_text: '',
            default_duration_minutes: '60',
            pricing_model: 'package',
            requires_skill: false,
            image: null,
        });
        serviceForm.clearErrors();
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingService) {
            serviceForm.transform((data) => ({
                category_id: data.category_id,
                name: data.name,
                description: data.description,
                included_items: data.included_items_text
                    .split('\n')
                    .map((s) => s.trim())
                    .filter(Boolean),
                excluded_items: data.excluded_items_text
                    .split('\n')
                    .map((s) => s.trim())
                    .filter(Boolean),
                default_duration_minutes: data.default_duration_minutes,
                pricing_model: data.pricing_model,
                requires_skill: data.requires_skill,
                ...(data.image instanceof File ? { image: data.image } : {}),
                _method: 'put',
            }));
            serviceForm.post(updateService.url(editingService.id), {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            });
            return;
        }

        serviceForm.transform((data) => ({
            category_id: data.category_id,
            name: data.name,
            description: data.description,
            default_duration_minutes: data.default_duration_minutes,
            pricing_model: data.pricing_model,
            requires_skill: data.requires_skill,
            ...(data.image instanceof File ? { image: data.image } : {}),
        }));
        serviceForm.post(storeService().url, {
            preserveScroll: true,
            onSuccess: () => cancelEdit(),
        });
    }

    return (
        <div className="grid gap-6 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle>
                        {editingService
                            ? `Edit ${editingService.name}`
                            : 'Add Service'}
                    </CardTitle>
                    <CardDescription>
                        {editingService
                            ? 'Update service details, duration, or cover image.'
                            : 'Define a bookable service under a category.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <AppSelect
                            id="service-category"
                            label="Category"
                            value={serviceForm.data.category_id}
                            onValueChange={(value) =>
                                serviceForm.setData('category_id', value)
                            }
                            options={categoryOptions}
                            placeholder="Select a category"
                            error={serviceForm.errors.category_id}
                        />
                        <AppInput
                            id="service-name"
                            label="Name"
                            value={serviceForm.data.name}
                            onChange={(e) =>
                                serviceForm.setData('name', e.target.value)
                            }
                            error={serviceForm.errors.name}
                            required
                        />
                        <AppInput
                            id="service-description"
                            label="Description"
                            value={serviceForm.data.description}
                            onChange={(e) =>
                                serviceForm.setData(
                                    'description',
                                    e.target.value,
                                )
                            }
                            error={serviceForm.errors.description}
                        />
                        <div className="grid gap-1.5">
                            <Label htmlFor="service-included-items">
                                What&apos;s Included (one per line)
                            </Label>
                            <textarea
                                id="service-included-items"
                                rows={3}
                                value={serviceForm.data.included_items_text}
                                onChange={(e) =>
                                    serviceForm.setData(
                                        'included_items_text',
                                        e.target.value,
                                    )
                                }
                                placeholder="Dusting & wiping&#10;Floor mopping"
                                className="flex w-full rounded-[10px] border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            />
                        </div>
                        <div className="grid gap-1.5">
                            <Label htmlFor="service-excluded-items">
                                Not Included (one per line)
                            </Label>
                            <textarea
                                id="service-excluded-items"
                                rows={3}
                                value={serviceForm.data.excluded_items_text}
                                onChange={(e) =>
                                    serviceForm.setData(
                                        'excluded_items_text',
                                        e.target.value,
                                    )
                                }
                                placeholder="Deep carpet shampooing&#10;Exterior windows"
                                className="flex w-full rounded-[10px] border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            />
                        </div>
                        <AppInput
                            id="service-duration"
                            label="Default Duration (mins)"
                            type="number"
                            value={serviceForm.data.default_duration_minutes}
                            onChange={(e) =>
                                serviceForm.setData(
                                    'default_duration_minutes',
                                    e.target.value,
                                )
                            }
                            error={serviceForm.errors.default_duration_minutes}
                            required
                        />
                        <div className="flex items-center gap-2.5 rounded-[10px] border border-border px-3 py-2.5">
                            <Checkbox
                                id="requires-skill"
                                checked={serviceForm.data.requires_skill}
                                onCheckedChange={(v) =>
                                    serviceForm.setData(
                                        'requires_skill',
                                        v === true,
                                    )
                                }
                            />
                            <Label
                                htmlFor="requires-skill"
                                className="cursor-pointer font-normal"
                            >
                                Requires skill approval
                            </Label>
                        </div>
                        <AppUploader
                            id="service-image"
                            label="Image (optional)"
                            accept="image/jpeg,image/png,image/webp"
                            description="JPG, PNG or WEBP"
                            value={
                                serviceForm.data.image ??
                                editingService?.image_url ??
                                null
                            }
                            onChange={(file) =>
                                serviceForm.setData('image', file)
                            }
                            error={serviceForm.errors.image}
                        />
                        <div className="flex flex-col gap-2">
                            <AppButton
                                type="submit"
                                className="w-full"
                                loading={serviceForm.processing}
                                icon={editingService ? <Save /> : <Plus />}
                            >
                                {editingService
                                    ? 'Save Service'
                                    : 'Create Service'}
                            </AppButton>
                            {editingService && (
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
                    <CardTitle>Services</CardTitle>
                    <CardDescription>
                        Upload cover images and manage service availability.
                    </CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border">
                    {services.length === 0 ? (
                        <div className="py-10 text-center text-sm text-muted-foreground">
                            No services yet. Add a service on the left to get
                            started.
                        </div>
                    ) : (
                        services.map((srv) => {
                            const isEditing = editingService?.id === srv.id;

                            return (
                                <div
                                    key={srv.id}
                                    className={`flex flex-wrap items-center justify-between gap-3 py-3 text-sm ${
                                        isEditing
                                            ? 'rounded-[10px] bg-secondary/50 px-3'
                                            : ''
                                    }`}
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <Avatar className="size-10 rounded-lg border border-border">
                                            {srv.image_url && (
                                                <AvatarImage
                                                    src={srv.image_url}
                                                    alt={srv.name}
                                                    className="object-cover"
                                                />
                                            )}
                                            <AvatarFallback className="rounded-lg">
                                                <ImageIcon className="size-4 text-muted-foreground" />
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0 space-y-1">
                                            <p className="truncate font-medium">
                                                {srv.name}
                                            </p>
                                            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                                {srv.category_name && (
                                                    <Badge
                                                        variant="secondary"
                                                        className="px-1.5 py-0 text-[11px]"
                                                    >
                                                        {srv.category_name}
                                                    </Badge>
                                                )}
                                                <span className="tabular-nums">
                                                    {
                                                        srv.default_duration_minutes
                                                    }{' '}
                                                    mins
                                                </span>
                                                <span className="tabular-nums">
                                                    {srv.packages_count}{' '}
                                                    packages
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-input bg-background px-2.5 text-xs font-medium shadow-xs transition-colors focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 hover:bg-accent hover:text-accent-foreground active:scale-[0.98]">
                                            <Upload className="size-3.5" />
                                            <span>
                                                {srv.image_url
                                                    ? 'Replace Image'
                                                    : 'Upload Image'}
                                            </span>
                                            <input
                                                type="file"
                                                accept="image/jpeg,image/png,image/webp"
                                                className="sr-only disabled:pointer-events-none disabled:opacity-50"
                                                onChange={(e) => {
                                                    const file =
                                                        e.target.files?.[0];
                                                    if (!file) {
                                                        return;
                                                    }

                                                    router.post(
                                                        uploadServiceImage.url(
                                                            srv.id,
                                                        ),
                                                        { image: file },
                                                        {
                                                            forceFormData: true,
                                                            preserveScroll: true,
                                                        },
                                                    );
                                                }}
                                            />
                                        </label>
                                        <StatusBadge
                                            status={
                                                srv.active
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
                                            onClick={() => startEdit(srv)}
                                            aria-label={`Edit ${srv.name}`}
                                        >
                                            <Pencil className="size-4" />
                                        </AppButton>
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                                router.patch(
                                                    toggleService.url(srv.id),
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
