import { router, useForm } from '@inertiajs/react';
import { Image as ImageIcon, Pencil, Plus, Save, Upload } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { AppUploader } from '@/components/app-uploader';
import InputError from '@/components/input-error';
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
import { Textarea } from '@/components/ui/textarea';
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
    included_items: string[];
    excluded_items: string[];
    active: boolean;
    requires_skill: boolean;
    default_duration_minutes: number;
    pricing_model: string;
    packages_count: number;
    image_url: string | null;
};

type ServiceFormData = {
    category_id: string;
    name: string;
    description: string;
    included_items_text: string;
    excluded_items_text: string;
    default_duration_minutes: string;
    pricing_model: string;
    requires_skill: boolean;
    image: File | null;
};

const PRICING_MODEL_OPTIONS = [
    { value: 'duration', label: 'Hourly / Duration' },
    { value: 'fixed', label: 'Fixed price' },
    { value: 'package', label: 'Package' },
];

const PRICING_MODEL_LABELS: Record<string, string> = Object.fromEntries(
    PRICING_MODEL_OPTIONS.map((option) => [option.value, option.label]),
);

function defaultServiceForm(categories: CategoryItem[]): ServiceFormData {
    return {
        category_id: categories[0] ? String(categories[0].id) : '',
        name: '',
        description: '',
        included_items_text: '',
        excluded_items_text: '',
        default_duration_minutes: '60',
        pricing_model: 'duration',
        requires_skill: false,
        image: null,
    };
}

function splitLines(value: string): string[] {
    return value
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
}

type ServicePartialProps = {
    categories: CategoryItem[];
    services: ServiceItem[];
    canManage: boolean;
};

export function ServicePartial({
    categories,
    services,
    canManage,
}: ServicePartialProps) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const serviceForm = useForm<ServiceFormData>(
        defaultServiceForm(categories),
    );
    const serviceErrors = serviceForm.errors as Record<
        string,
        string | undefined
    >;

    const editingService =
        editingId !== null
            ? (services.find((service) => service.id === editingId) ?? null)
            : null;

    const categoryOptions = categories.map((category) => ({
        label: category.active ? category.name : `${category.name} (inactive)`,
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
        serviceForm.setData(defaultServiceForm(categories));
        serviceForm.clearErrors();
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingService) {
            serviceForm.transform((data) => ({
                category_id: data.category_id,
                name: data.name,
                description: data.description,
                included_items: splitLines(data.included_items_text),
                excluded_items: splitLines(data.excluded_items_text),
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
            included_items: splitLines(data.included_items_text),
            excluded_items: splitLines(data.excluded_items_text),
            default_duration_minutes: data.default_duration_minutes,
            pricing_model: data.pricing_model,
            requires_skill: data.requires_skill,
            ...(data.image instanceof File ? { image: data.image } : {}),
        }));
        serviceForm.post(storeService().url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => cancelEdit(),
        });
    }

    return (
        <div
            className={`grid items-start gap-6 ${
                canManage ? 'lg:grid-cols-12' : ''
            }`}
        >
            {canManage &&
                (categories.length === 0 ? (
                    <Card className="lg:col-span-4">
                        <CardHeader>
                            <CardTitle>Add a category first</CardTitle>
                            <CardDescription>
                                Services must belong to a service category.
                                Switch to the Categories tab to create one.
                            </CardDescription>
                        </CardHeader>
                    </Card>
                ) : (
                    <Card className="lg:col-span-4">
                        <CardHeader>
                            <CardTitle>
                                {editingService
                                    ? `Edit ${editingService.name}`
                                    : 'Add Service'}
                            </CardTitle>
                            <CardDescription>
                                {editingService
                                    ? 'Update service details, duration, pricing model, or cover image.'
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
                                        serviceForm.setData(
                                            'category_id',
                                            value,
                                        )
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
                                        serviceForm.setData(
                                            'name',
                                            e.target.value,
                                        )
                                    }
                                    error={serviceForm.errors.name}
                                    required
                                />
                                <div className="grid gap-2">
                                    <Label htmlFor="service-description">
                                        Description
                                    </Label>
                                    <Textarea
                                        id="service-description"
                                        rows={3}
                                        value={serviceForm.data.description}
                                        onChange={(e) =>
                                            serviceForm.setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Describe what this service covers."
                                        aria-invalid={Boolean(
                                            serviceForm.errors.description,
                                        )}
                                    />
                                    <InputError
                                        message={serviceForm.errors.description}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="service-included-items">
                                        What&apos;s Included (one per line)
                                    </Label>
                                    <Textarea
                                        id="service-included-items"
                                        rows={3}
                                        value={
                                            serviceForm.data.included_items_text
                                        }
                                        onChange={(e) =>
                                            serviceForm.setData(
                                                'included_items_text',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={
                                            'Dusting & wiping\nFloor mopping'
                                        }
                                        aria-invalid={Boolean(
                                            serviceErrors['included_items.0'] ??
                                            serviceErrors.included_items,
                                        )}
                                    />
                                    <InputError
                                        message={
                                            serviceErrors['included_items.0'] ??
                                            serviceErrors.included_items
                                        }
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="service-excluded-items">
                                        Not Included (one per line)
                                    </Label>
                                    <Textarea
                                        id="service-excluded-items"
                                        rows={3}
                                        value={
                                            serviceForm.data.excluded_items_text
                                        }
                                        onChange={(e) =>
                                            serviceForm.setData(
                                                'excluded_items_text',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={
                                            'Deep carpet shampooing\nExterior windows'
                                        }
                                        aria-invalid={Boolean(
                                            serviceErrors['excluded_items.0'] ??
                                            serviceErrors.excluded_items,
                                        )}
                                    />
                                    <InputError
                                        message={
                                            serviceErrors['excluded_items.0'] ??
                                            serviceErrors.excluded_items
                                        }
                                    />
                                </div>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <AppInput
                                        id="service-duration"
                                        label="Default Duration (mins)"
                                        type="number"
                                        min={15}
                                        max={720}
                                        value={
                                            serviceForm.data
                                                .default_duration_minutes
                                        }
                                        onChange={(e) =>
                                            serviceForm.setData(
                                                'default_duration_minutes',
                                                e.target.value,
                                            )
                                        }
                                        error={
                                            serviceForm.errors
                                                .default_duration_minutes
                                        }
                                        required
                                    />
                                    <AppSelect
                                        id="service-pricing-model"
                                        label="Pricing Model"
                                        value={serviceForm.data.pricing_model}
                                        onValueChange={(value) =>
                                            serviceForm.setData(
                                                'pricing_model',
                                                value,
                                            )
                                        }
                                        options={PRICING_MODEL_OPTIONS}
                                        placeholder="Select pricing model"
                                        error={serviceForm.errors.pricing_model}
                                    />
                                </div>
                                <div className="flex items-center gap-2.5 rounded-[10px] border border-border px-3 py-2.5">
                                    <Checkbox
                                        id="requires-skill"
                                        checked={
                                            serviceForm.data.requires_skill
                                        }
                                        onCheckedChange={(checked) =>
                                            serviceForm.setData(
                                                'requires_skill',
                                                checked === true,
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
                                    maxSizeMB={2}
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
                                        icon={
                                            editingService ? <Save /> : <Plus />
                                        }
                                    >
                                        {editingService
                                            ? 'Save Service'
                                            : 'Create Service'}
                                    </AppButton>
                                    {editingService && (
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
                ))}

            <Card className={canManage ? 'lg:col-span-8' : ''}>
                <CardHeader>
                    <CardTitle>Services</CardTitle>
                    <CardDescription className="tabular-nums">
                        {services.length}{' '}
                        {services.length === 1 ? 'service' : 'services'}{' '}
                        configured.
                    </CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border">
                    {services.length === 0 ? (
                        <div className="py-10 text-center text-sm text-muted-foreground">
                            No services yet.
                            {canManage ? ' Add a service to get started.' : ''}
                        </div>
                    ) : (
                        services.map((service) => {
                            const isEditing = editingService?.id === service.id;

                            return (
                                <div
                                    key={service.id}
                                    className={`flex flex-wrap items-center justify-between gap-3 py-3 text-sm ${
                                        isEditing
                                            ? 'rounded-[10px] bg-secondary/50 px-3'
                                            : ''
                                    }`}
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <Avatar className="size-10 rounded-lg border border-border">
                                            {service.image_url && (
                                                <AvatarImage
                                                    src={service.image_url}
                                                    alt={service.name}
                                                    className="object-cover"
                                                />
                                            )}
                                            <AvatarFallback className="rounded-lg">
                                                <ImageIcon className="size-4 text-muted-foreground" />
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0 space-y-1">
                                            <p className="truncate font-medium">
                                                {service.name}
                                            </p>
                                            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                                {service.category_name && (
                                                    <Badge
                                                        variant="secondary"
                                                        className="px-1.5 py-0 text-[11px]"
                                                    >
                                                        {service.category_name}
                                                    </Badge>
                                                )}
                                                <span className="tabular-nums">
                                                    {
                                                        service.default_duration_minutes
                                                    }{' '}
                                                    mins
                                                </span>
                                                <span>
                                                    {PRICING_MODEL_LABELS[
                                                        service.pricing_model
                                                    ] ?? service.pricing_model}
                                                </span>
                                                <span className="tabular-nums">
                                                    {service.packages_count}{' '}
                                                    packages
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        {canManage && (
                                            <>
                                                <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-input bg-background px-2.5 text-xs font-medium shadow-xs transition-colors focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 hover:bg-accent hover:text-accent-foreground active:scale-[0.98]">
                                                    <Upload className="size-3.5" />
                                                    <span>
                                                        {service.image_url
                                                            ? 'Replace Image'
                                                            : 'Upload Image'}
                                                    </span>
                                                    <input
                                                        type="file"
                                                        accept="image/jpeg,image/png,image/webp"
                                                        aria-label={`Upload image for ${service.name}`}
                                                        className="sr-only"
                                                        onClick={(e) => {
                                                            e.currentTarget.value =
                                                                '';
                                                        }}
                                                        onChange={(e) => {
                                                            const file =
                                                                e.target
                                                                    .files?.[0];
                                                            if (!file) {
                                                                return;
                                                            }

                                                            router.post(
                                                                uploadServiceImage.url(
                                                                    service.id,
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
                                                <AppButton
                                                    type="button"
                                                    size="icon"
                                                    variant={
                                                        isEditing
                                                            ? 'default'
                                                            : 'ghost'
                                                    }
                                                    onClick={() =>
                                                        startEdit(service)
                                                    }
                                                    aria-label={`Edit ${service.name}`}
                                                >
                                                    <Pencil className="size-4" />
                                                </AppButton>
                                            </>
                                        )}
                                        <StatusBadge
                                            status={
                                                service.active
                                                    ? 'active'
                                                    : 'offline'
                                            }
                                        />
                                        {canManage && (
                                            <AppButton
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() =>
                                                    router.patch(
                                                        toggleService.url(
                                                            service.id,
                                                        ),
                                                        {},
                                                        {
                                                            preserveScroll: true,
                                                        },
                                                    )
                                                }
                                            >
                                                {service.active
                                                    ? 'Disable'
                                                    : 'Enable'}
                                            </AppButton>
                                        )}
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
