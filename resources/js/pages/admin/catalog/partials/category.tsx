import { router, useForm } from '@inertiajs/react';
import { Plus, Save } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppDrawer } from '@/components/app-drawer';
import { AppInput } from '@/components/app-input';
import { AppUploader } from '@/components/app-uploader';
import InputError from '@/components/input-error';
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
    update as updateCategory,
} from '@/routes/admin/catalog/categories';
import { createCategoryColumns } from './category-columns';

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
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<CategoryItem | null>(null);
    const [deleting, setDeleting] = useState(false);
    const categoryForm = useForm<CategoryFormData>(DEFAULT_CATEGORY_FORM);

    const columns = useMemo(
        () =>
            createCategoryColumns({
                canManage,
                onEdit: (category) => startEdit(category),
                onDelete: (category) => setDeleteTarget(category),
            }),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [canManage],
    );

    function handleConfirmDelete() {
        if (!deleteTarget) {
            return;
        }
        setDeleting(true);
        router.delete(`/admin/catalog/categories/${deleteTarget.id}`, {
            preserveScroll: true,
            onSuccess: () => setDeleteTarget(null),
            onFinish: () => setDeleting(false),
        });
    }

    const editingCategory =
        editingId !== null
            ? (categories.find((category) => category.id === editingId) ?? null)
            : null;

    function openCreate() {
        setEditingId(null);
        categoryForm.setData(DEFAULT_CATEGORY_FORM);
        categoryForm.clearErrors();
        setDrawerOpen(true);
    }

    function startEdit(category: CategoryItem) {
        setEditingId(category.id);
        categoryForm.setData({
            name: category.name,
            description: category.description ?? '',
            image: null,
        });
        categoryForm.clearErrors();
        setDrawerOpen(true);
    }

    function cancelEdit() {
        setDrawerOpen(false);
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
        <>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                    <div>
                        <CardTitle>Categories</CardTitle>
                        <CardDescription className="tabular-nums">
                            {categories.length}{' '}
                            {categories.length === 1
                                ? 'category'
                                : 'categories'}{' '}
                            configured.
                        </CardDescription>
                    </div>
                    {canManage && (
                        <AppButton
                            type="button"
                            size="sm"
                            icon={<Plus />}
                            onClick={openCreate}
                        >
                            Add Category
                        </AppButton>
                    )}
                </CardHeader>
                <CardContent>
                    <AppDataTable
                        columns={columns}
                        data={categories}
                        searchKey="name"
                        searchPlaceholder="Search categories..."
                        emptyMessage="No categories yet."
                    />
                </CardContent>
            </Card>

            {canManage && (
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
                        editingCategory
                            ? `Edit ${editingCategory.name}`
                            : 'Add Category'
                    }
                    description={
                        editingCategory
                            ? 'Update category details or replace its cover image.'
                            : 'Create a top-level grouping for services.'
                    }
                >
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
                        <div className="flex justify-end gap-2 pt-2">
                            <AppButton
                                type="button"
                                variant="outline"
                                onClick={cancelEdit}
                            >
                                Cancel
                            </AppButton>
                            <AppButton
                                type="submit"
                                loading={categoryForm.processing}
                                icon={editingCategory ? <Save /> : <Plus />}
                            >
                                {editingCategory
                                    ? 'Save Category'
                                    : 'Create Category'}
                            </AppButton>
                        </div>
                    </form>
                </AppDrawer>
            )}

            <AppAlertDialog
                open={deleteTarget !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeleteTarget(null);
                    }
                }}
                title="Delete Category"
                description={
                    deleteTarget
                        ? `Are you sure you want to delete "${deleteTarget.name}"? Categories with existing services cannot be deleted.`
                        : undefined
                }
                loading={deleting}
                onConfirm={handleConfirmDelete}
            />
        </>
    );
}
