import { router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Save } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    store as storePackage,
    toggle as togglePackage,
    update as updatePackage,
} from '@/routes/admin/catalog/packages';
import type { ServiceItem } from './service';

export type PackageItem = {
    id: number;
    service_id: number;
    service_name: string | null;
    name: string;
    duration_minutes: number;
    base_price: number;
    currency: string;
    active: boolean;
    addon_ids: number[];
};

export function PackagePartial({
    services,
    packages,
}: {
    services: ServiceItem[];
    packages: PackageItem[];
}) {
    const defaultServiceId = String(services[0]?.id ?? '');
    const [editingId, setEditingId] = useState<number | null>(null);

    const packageForm = useForm({
        service_id: defaultServiceId,
        name: '',
        duration_minutes: '60',
        base_price: '499',
        addon_ids: [] as number[],
    });

    const editingPackage =
        editingId !== null
            ? (packages.find((pkg) => pkg.id === editingId) ?? null)
            : null;

    const serviceOptions = services.map((service) => ({
        label: service.name,
        value: String(service.id),
    }));

    function startEdit(pkg: PackageItem) {
        setEditingId(pkg.id);
        packageForm.setData({
            service_id: String(pkg.service_id),
            name: pkg.name,
            duration_minutes: String(pkg.duration_minutes),
            base_price: String(pkg.base_price),
            addon_ids: pkg.addon_ids,
        });
        packageForm.clearErrors();
    }

    function cancelEdit() {
        setEditingId(null);
        packageForm.setData({
            service_id: defaultServiceId,
            name: '',
            duration_minutes: '60',
            base_price: '499',
            addon_ids: [],
        });
        packageForm.clearErrors();
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingPackage) {
            packageForm.put(updatePackage.url(editingPackage.id), {
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            });
            return;
        }

        packageForm.post(storePackage().url, {
            preserveScroll: true,
            onSuccess: () => cancelEdit(),
        });
    }

    return (
        <div className="grid gap-6 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle>
                        {editingPackage
                            ? `Edit ${editingPackage.name}`
                            : 'Add Package'}
                    </CardTitle>
                    <CardDescription>
                        {editingPackage
                            ? 'Update duration, base pricing, or service.'
                            : 'Configure fixed duration and base pricing.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <AppSelect
                            id="package-service"
                            label="Service"
                            value={packageForm.data.service_id}
                            onValueChange={(value) =>
                                packageForm.setData('service_id', value)
                            }
                            options={serviceOptions}
                            placeholder="Select a service"
                            error={packageForm.errors.service_id}
                        />
                        <AppInput
                            id="package-name"
                            label="Package Name"
                            value={packageForm.data.name}
                            onChange={(e) =>
                                packageForm.setData('name', e.target.value)
                            }
                            error={packageForm.errors.name}
                            required
                        />
                        <div className="grid grid-cols-2 gap-3">
                            <AppInput
                                id="package-duration"
                                label="Duration (mins)"
                                type="number"
                                value={packageForm.data.duration_minutes}
                                onChange={(e) =>
                                    packageForm.setData(
                                        'duration_minutes',
                                        e.target.value,
                                    )
                                }
                                error={packageForm.errors.duration_minutes}
                                required
                            />
                            <AppInput
                                id="package-price"
                                label="Base Price"
                                value={packageForm.data.base_price}
                                onChange={(e) =>
                                    packageForm.setData(
                                        'base_price',
                                        e.target.value,
                                    )
                                }
                                error={packageForm.errors.base_price}
                                required
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <AppButton
                                type="submit"
                                className="w-full"
                                loading={packageForm.processing}
                                icon={editingPackage ? <Save /> : <Plus />}
                            >
                                {editingPackage
                                    ? 'Save Package'
                                    : 'Create Package'}
                            </AppButton>
                            {editingPackage && (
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
                    <CardTitle>Packages</CardTitle>
                    <CardDescription>
                        Service packages and base rates.
                    </CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border">
                    {packages.length === 0 ? (
                        <div className="py-10 text-center text-sm text-muted-foreground">
                            No packages yet. Add a package on the left to define
                            pricing.
                        </div>
                    ) : (
                        packages.map((pkg) => {
                            const isEditing = editingPackage?.id === pkg.id;

                            return (
                                <div
                                    key={pkg.id}
                                    className={`flex flex-wrap items-center justify-between gap-3 py-3 text-sm ${
                                        isEditing
                                            ? 'rounded-[10px] bg-secondary/50 px-3'
                                            : ''
                                    }`}
                                >
                                    <div className="min-w-0 space-y-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="font-medium">
                                                {pkg.name}
                                            </p>
                                            {pkg.service_name && (
                                                <Badge variant="outline">
                                                    {pkg.service_name}
                                                </Badge>
                                            )}
                                        </div>
                                        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground tabular-nums">
                                            <span>
                                                {pkg.duration_minutes} mins
                                            </span>
                                            <span>
                                                {pkg.currency} {pkg.base_price}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <StatusBadge
                                            status={
                                                pkg.active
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
                                            onClick={() => startEdit(pkg)}
                                            aria-label={`Edit ${pkg.name}`}
                                        >
                                            <Pencil className="size-4" />
                                        </AppButton>
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                                router.patch(
                                                    togglePackage.url(pkg.id),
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
