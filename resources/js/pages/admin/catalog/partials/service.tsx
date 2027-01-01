import { router, useForm } from '@inertiajs/react';
import { Plus, Save } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppDrawer } from '@/components/app-drawer';
import { AppInput } from '@/components/app-input';
import {
    AppLocaleTabs,
    type TranslatableValue,
} from '@/components/app-locale-tabs';
import { AppSelect } from '@/components/app-select';
import { AppUploader } from '@/components/app-uploader';
import InputError from '@/components/input-error';
import type { SupportedLocale } from '@/i18n';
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
    store as storeService,
    update as updateService,
} from '@/routes/admin/catalog/services';
import type { CategoryItem } from './category';
import { createServiceColumns } from './service-columns';

export type ServiceItem = {
    id: number;
    category_id: number;
    category_name: string | null;
    name: string;
    name_translations?: Record<string, string>;
    slug: string;
    description: string | null;
    description_translations?: Record<string, string>;
    included_items: string[];
    excluded_items: string[];
    active: boolean;
    requires_skill: boolean;
    default_duration_minutes: number;
    min_duration_minutes?: number | null;
    max_duration_minutes?: number | null;
    pricing_model: string;
    packages_count: number;
    image_url: string | null;
};

type ServiceFormData = {
    category_id: string;
    name: TranslatableValue;
    description: TranslatableValue;
    included_items_text: string;
    excluded_items_text: string;
    default_duration_minutes: string;
    min_duration_minutes: string;
    max_duration_minutes: string;
    pricing_model: string;
    requires_skill: boolean;
    image: File | null;
};

const PRICING_MODEL_OPTIONS = [
    { value: 'duration', label: 'Hourly / Duration' },
    { value: 'fixed', label: 'Fixed price' },
    { value: 'package', label: 'Package' },
];

function defaultServiceForm(categories: CategoryItem[]): ServiceFormData {
    return {
        category_id: categories[0] ? String(categories[0].id) : '',
        name: { en: '', hi: '' },
        description: { en: '', hi: '' },
        included_items_text: '',
        excluded_items_text: '',
        default_duration_minutes: '60',
        min_duration_minutes: '',
        max_duration_minutes: '',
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
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<ServiceItem | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [activeLocale, setActiveLocale] = useState<SupportedLocale>('en');
    const serviceForm = useForm<ServiceFormData>(
        defaultServiceForm(categories),
    );

    const columns = useMemo(
        () =>
            createServiceColumns({
                canManage,
                onEdit: (service) => startEdit(service),
                onDelete: (service) => setDeleteTarget(service),
            }),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [canManage],
    );

    function handleConfirmDelete() {
        if (!deleteTarget) {
            return;
        }
        setDeleting(true);
        router.delete(`/admin/catalog/services/${deleteTarget.id}`, {
            preserveScroll: true,
            onSuccess: () => setDeleteTarget(null),
            onFinish: () => setDeleting(false),
        });
    }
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

    function openCreate() {
        setEditingId(null);
        serviceForm.setData(defaultServiceForm(categories));
        serviceForm.clearErrors();
        setDrawerOpen(true);
    }

    function startEdit(service: ServiceItem) {
        setEditingId(service.id);
        setActiveLocale('en');
        serviceForm.setData({
            category_id: String(service.category_id),
            name: {
                en: service.name_translations?.en ?? service.name ?? '',
                hi: service.name_translations?.hi ?? '',
            },
            description: {
                en:
                    service.description_translations?.en ??
                    service.description ??
                    '',
                hi: service.description_translations?.hi ?? '',
            },
            included_items_text: (service.included_items ?? []).join('\n'),
            excluded_items_text: (service.excluded_items ?? []).join('\n'),
            default_duration_minutes: String(service.default_duration_minutes),
            min_duration_minutes:
                service.min_duration_minutes != null
                    ? String(service.min_duration_minutes)
                    : '',
            max_duration_minutes:
                service.max_duration_minutes != null
                    ? String(service.max_duration_minutes)
                    : '',
            pricing_model: service.pricing_model,
            requires_skill: service.requires_skill,
            image: null,
        });
        serviceForm.clearErrors();
        setDrawerOpen(true);
    }

    function cancelEdit() {
        setDrawerOpen(false);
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
                min_duration_minutes: data.min_duration_minutes || null,
                max_duration_minutes: data.max_duration_minutes || null,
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
            min_duration_minutes: data.min_duration_minutes || null,
            max_duration_minutes: data.max_duration_minutes || null,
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
        <>
            {canManage && categories.length === 0 ? (
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Add a category first</CardTitle>
                        <CardDescription>
                            Services must belong to a service category. Switch
                            to the Categories tab to create one.
                        </CardDescription>
                    </CardHeader>
                </Card>
            ) : (
                canManage && (
                    <AppDrawer
                        open={drawerOpen}
                        onOpenChange={(open) => {
                            if (!open) {
                                cancelEdit();
                            } else {
                                setDrawerOpen(true);
                            }
                        }}
                        title={
                            editingService
                                ? `Edit ${editingService.name}`
                                : 'Add Service'
                        }
                        description={
                            editingService
                                ? 'Update service details, duration, pricing model, or cover image.'
                                : 'Define a bookable service under a category.'
                        }
                        className="data-[vaul-drawer-direction=right]:sm:max-w-2xl"
                    >
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <AppLocaleTabs
                                value={activeLocale}
                                onChange={setActiveLocale}
                            />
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
                                label={`Name (${activeLocale.toUpperCase()})`}
                                value={
                                    serviceForm.data.name[activeLocale] ?? ''
                                }
                                onChange={(e) =>
                                    serviceForm.setData('name', {
                                        ...serviceForm.data.name,
                                        [activeLocale]: e.target.value,
                                    })
                                }
                                error={
                                    serviceErrors[`name.${activeLocale}`] ??
                                    serviceErrors['name.en'] ??
                                    serviceForm.errors.name
                                }
                                required={activeLocale === 'en'}
                            />
                            <div className="grid gap-2">
                                <Label htmlFor="service-description">
                                    {`Description (${activeLocale.toUpperCase()})`}
                                </Label>
                                <Textarea
                                    id="service-description"
                                    rows={3}
                                    value={
                                        serviceForm.data.description[
                                            activeLocale
                                        ] ?? ''
                                    }
                                    onChange={(e) =>
                                        serviceForm.setData('description', {
                                            ...serviceForm.data.description,
                                            [activeLocale]: e.target.value,
                                        })
                                    }
                                    placeholder="Describe what this service covers."
                                    aria-invalid={Boolean(
                                        serviceErrors[
                                            `description.${activeLocale}`
                                        ] ?? serviceForm.errors.description,
                                    )}
                                />
                                <InputError
                                    message={
                                        serviceErrors[
                                            `description.${activeLocale}`
                                        ] ?? serviceForm.errors.description
                                    }
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="service-included-items">
                                    What&apos;s Included (one per line)
                                </Label>
                                <Textarea
                                    id="service-included-items"
                                    rows={3}
                                    value={serviceForm.data.included_items_text}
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
                                    value={serviceForm.data.excluded_items_text}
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
                                <AppInput
                                    id="service-min-duration"
                                    label="Min Duration (mins)"
                                    type="number"
                                    min={15}
                                    max={720}
                                    value={
                                        serviceForm.data.min_duration_minutes
                                    }
                                    onChange={(e) =>
                                        serviceForm.setData(
                                            'min_duration_minutes',
                                            e.target.value,
                                        )
                                    }
                                    error={
                                        serviceForm.errors.min_duration_minutes
                                    }
                                />
                                <AppInput
                                    id="service-max-duration"
                                    label="Max Duration (mins)"
                                    type="number"
                                    min={15}
                                    max={720}
                                    value={
                                        serviceForm.data.max_duration_minutes
                                    }
                                    onChange={(e) =>
                                        serviceForm.setData(
                                            'max_duration_minutes',
                                            e.target.value,
                                        )
                                    }
                                    error={
                                        serviceForm.errors.max_duration_minutes
                                    }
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
                                    checked={serviceForm.data.requires_skill}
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
                                    icon={editingService ? <Save /> : <Plus />}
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
                    </AppDrawer>
                )
            )}

            <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                    <div>
                        <CardTitle>Services</CardTitle>
                        <CardDescription className="tabular-nums">
                            {services.length}{' '}
                            {services.length === 1 ? 'service' : 'services'}{' '}
                            configured.
                        </CardDescription>
                    </div>
                    {canManage && categories.length > 0 && (
                        <AppButton
                            type="button"
                            size="sm"
                            icon={<Plus />}
                            onClick={openCreate}
                        >
                            Add Service
                        </AppButton>
                    )}
                </CardHeader>
                <CardContent>
                    <AppDataTable
                        columns={columns}
                        data={services}
                        searchKey="name"
                        searchPlaceholder="Search services..."
                        emptyMessage="No services yet."
                    />
                </CardContent>
            </Card>

            <AppAlertDialog
                open={deleteTarget !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeleteTarget(null);
                    }
                }}
                title="Delete Service"
                description={
                    deleteTarget
                        ? `Are you sure you want to delete "${deleteTarget.name}"? Services with existing bookings cannot be deleted.`
                        : undefined
                }
                loading={deleting}
                onConfirm={handleConfirmDelete}
            />
        </>
    );
}
