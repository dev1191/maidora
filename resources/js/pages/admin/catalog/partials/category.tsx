import { router, useForm } from '@inertiajs/react';
import { Image as ImageIcon, Pencil, Plus, Save } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppUploader } from '@/components/app-uploader';
import InputError from '@/components/input-error';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    store as storeCategory,
    toggle as toggleCategory,
    update as updateCategory,
} from '@/routes/admin/catalog/categories';

export type CategoryItem = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    active: boolean;
    services_count: number;
    image_url: string | null;
};

type CategoryFormData = {
    name: string;
    description: string;
    image: File | null;
};

const DEFAULT_CATEGORY_FORM: CategoryFormData = {
    name: '',
    description: '',
    image: null,
};

type CategoryPartialProps = {
    categories: CategoryItem[];
    canManage: boolean;
};

export function CategoryPartial({
    categories,
    canManage,
}: CategoryPartialProps) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const categoryForm = useForm<CategoryFormData>(DEFAULT_CATEGORY_FORM);

    const editingCategory =
        editingId !== null
            ? (categories.find((category) => category.id === editingId) ?? null)
            : null;

    function startEdit(category: CategoryItem) {
        setEditingId(category.id);
        categoryForm.setData({
            name: category.name,
            description: category.description ?? '',
            image: null,
        });
        categoryForm.clearErrors();
    }

    function cancelEdit() {
        setEditingId(null);
        categoryForm.setData(DEFAULT_CATEGORY_FORM);
        categoryForm.clearErrors();
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingCategory) {
            categoryForm.transform((data) => ({
                name: data.name,
                description: data.description,
                ...(data.image instanceof File ? { image: data.image } : {}),
                _method: 'put',
            }));
            categoryForm.post(updateCategory.url(editingCategory.id), {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            });

            return;
        }

        categoryForm.transform((data) => ({
            name: data.name,
            description: data.description,
            ...(data.image instanceof File ? { image: data.image } : {}),
        }));
        categoryForm.post(storeCategory().url, {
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
            {canManage && (
                <Card className="lg:col-span-4">
                    <CardHeader>
                        <CardTitle>
                            {editingCategory
                                ? `Edit ${editingCategory.name}`
                                : 'Add Category'}
                        </CardTitle>
                        <CardDescription>
                            {editingCategory
                                ? 'Update category details or replace its cover image.'
                                : 'Create a top-level grouping for services.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <AppInput
                                id="category-name"
                                label="Name"
                                value={categoryForm.data.name}
                                onChange={(e) =>
                                    categoryForm.setData('name', e.target.value)
                                }
                                error={categoryForm.errors.name}
                                required
                            />
                            <div className="grid gap-2">
                                <Label htmlFor="category-description">
                                    Description
                                </Label>
                                <Textarea
                                    id="category-description"
                                    rows={3}
                                    value={categoryForm.data.description}
                                    onChange={(e) =>
                                        categoryForm.setData(
                                            'description',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Optional category summary."
                                    aria-invalid={Boolean(
                                        categoryForm.errors.description,
                                    )}
                                />
                                <InputError
                                    message={categoryForm.errors.description}
                                />
                            </div>
                            <AppUploader
                                id="category-image"
                                label="Image (optional)"
                                accept="image/jpeg,image/png,image/webp"
                                description="JPG, PNG or WEBP"
                                maxSizeMB={2}
                                value={
                                    categoryForm.data.image ??
                                    editingCategory?.image_url ??
                                    null
                                }
                                onChange={(file) =>
                                    categoryForm.setData('image', file)
                                }
                                error={categoryForm.errors.image}
                            />
                            <div className="flex flex-col gap-2">
                                <AppButton
                                    type="submit"
                                    className="w-full"
                                    loading={categoryForm.processing}
                                    icon={editingCategory ? <Save /> : <Plus />}
                                >
                                    {editingCategory
                                        ? 'Save Category'
                                        : 'Create Category'}
                                </AppButton>
                                {editingCategory && (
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
            )}

            <Card className={canManage ? 'lg:col-span-8' : ''}>
                <CardHeader>
                    <CardTitle>Categories</CardTitle>
                    <CardDescription className="tabular-nums">
                        {categories.length}{' '}
                        {categories.length === 1 ? 'category' : 'categories'}{' '}
                        configured.
                    </CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border">
                    {categories.length === 0 ? (
                        <div className="py-10 text-center text-sm text-muted-foreground">
                            No categories yet.
                            {canManage
                                ? ' Add a category to organize services.'
                                : ''}
                        </div>
                    ) : (
                        categories.map((category) => {
                            const isEditing =
                                editingCategory?.id === category.id;

                            return (
                                <div
                                    key={category.id}
                                    className={`flex flex-wrap items-center justify-between gap-3 py-3 text-sm ${
                                        isEditing
                                            ? 'rounded-[10px] bg-secondary/50 px-3'
                                            : ''
                                    }`}
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <Avatar className="size-10 rounded-lg border border-border">
                                            {category.image_url && (
                                                <AvatarImage
                                                    src={category.image_url}
                                                    alt={category.name}
                                                    className="object-cover"
                                                />
                                            )}
                                            <AvatarFallback className="rounded-lg">
                                                <ImageIcon className="size-4 text-muted-foreground" />
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0 space-y-1">
                                            <p className="truncate font-medium">
                                                {category.name}
                                            </p>
                                            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                                <span className="font-mono">
                                                    /{category.slug}
                                                </span>
                                                <span className="tabular-nums">
                                                    {category.services_count}{' '}
                                                    {category.services_count ===
                                                    1
                                                        ? 'service'
                                                        : 'services'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        {canManage && (
                                            <AppButton
                                                type="button"
                                                size="icon"
                                                variant={
                                                    isEditing
                                                        ? 'default'
                                                        : 'ghost'
                                                }
                                                onClick={() =>
                                                    startEdit(category)
                                                }
                                                aria-label={`Edit ${category.name}`}
                                            >
                                                <Pencil className="size-4" />
                                            </AppButton>
                                        )}
                                        <StatusBadge
                                            status={
                                                category.active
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
                                                        toggleCategory.url(
                                                            category.id,
                                                        ),
                                                        {},
                                                        {
                                                            preserveScroll: true,
                                                        },
                                                    )
                                                }
                                            >
                                                {category.active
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
