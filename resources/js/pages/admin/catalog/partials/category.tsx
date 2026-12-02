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
    services_count?: number;
    image_url?: string | null;
};

const DEFAULT_CATEGORY_FORM = {
    name: '',
    description: '',
    image: null as File | null,
};

export function CategoryPartial({
    categories,
}: {
    categories: CategoryItem[];
}) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const categoryForm = useForm(DEFAULT_CATEGORY_FORM);

    const editingCategory =
        editingId !== null
            ? (categories.find((cat) => cat.id === editingId) ?? null)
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
            preserveScroll: true,
            onSuccess: () => cancelEdit(),
        });
    }

    return (
        <div className="grid gap-6 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle>
                        {editingCategory
                            ? `Edit ${editingCategory.name}`
                            : 'Add Category'}
                    </CardTitle>
                    <CardDescription>
                        {editingCategory
                            ? 'Update category details or replace its cover image.'
                            : 'Create a top-level service grouping.'}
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
                        <AppInput
                            id="category-description"
                            label="Description"
                            value={categoryForm.data.description}
                            onChange={(e) =>
                                categoryForm.setData(
                                    'description',
                                    e.target.value,
                                )
                            }
                            error={categoryForm.errors.description}
                        />
                        <AppUploader
                            id="category-image"
                            label="Image (optional)"
                            accept="image/jpeg,image/png,image/webp"
                            description="JPG, PNG or WEBP"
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
                    <CardTitle>Categories</CardTitle>
                    <CardDescription>
                        Active and inactive catalog categories.
                    </CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border">
                    {categories.length === 0 ? (
                        <div className="py-10 text-center text-sm text-muted-foreground">
                            No categories yet. Add a category on the left to
                            organize services.
                        </div>
                    ) : (
                        categories.map((cat) => {
                            const isEditing = editingCategory?.id === cat.id;

                            return (
                                <div
                                    key={cat.id}
                                    className={`flex flex-wrap items-center justify-between gap-3 py-3 text-sm ${
                                        isEditing
                                            ? 'rounded-[10px] bg-secondary/50 px-3'
                                            : ''
                                    }`}
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <Avatar className="size-10 rounded-lg border border-border">
                                            {cat.image_url && (
                                                <AvatarImage
                                                    src={cat.image_url}
                                                    alt={cat.name}
                                                    className="object-cover"
                                                />
                                            )}
                                            <AvatarFallback className="rounded-lg">
                                                <ImageIcon className="size-4 text-muted-foreground" />
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0">
                                            <p className="truncate font-medium">
                                                {cat.name}
                                            </p>
                                            <p className="truncate text-xs text-muted-foreground">
                                                {cat.slug}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <StatusBadge
                                            status={
                                                cat.active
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
                                            onClick={() => startEdit(cat)}
                                            aria-label={`Edit ${cat.name}`}
                                        >
                                            <Pencil className="size-4" />
                                        </AppButton>
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                                router.patch(
                                                    toggleCategory.url(cat.id),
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
