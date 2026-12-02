import type { InertiaFormProps } from '@inertiajs/react';
import { Plus, Save } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import InputError from '@/components/input-error';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export type DocTypeRow = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    is_required: boolean;
    requires_expiry: boolean;
    is_active: boolean;
    sort_order: number;
};

export type DocTypeFormState = {
    name: string;
    slug: string;
    description: string;
    is_required: boolean;
    requires_expiry: boolean;
};

export const DEFAULT_DOC_TYPE_FORM: DocTypeFormState = {
    name: '',
    slug: '',
    description: '',
    is_required: true,
    requires_expiry: false,
};

type DocumentTypeFormPartialProps = {
    form: InertiaFormProps<DocTypeFormState>;
    editingType: DocTypeRow | null;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    onCancelEdit: () => void;
};

export function DocumentTypeFormPartial({
    form,
    editingType,
    onSubmit,
    onCancelEdit,
}: DocumentTypeFormPartialProps) {
    return (
        <Card className="lg:col-span-4">
            <CardHeader>
                <CardTitle>
                    {editingType
                        ? `Edit ${editingType.name}`
                        : 'Add Document Type'}
                </CardTitle>
                <CardDescription>
                    {editingType
                        ? 'Update document type name, slug, or requirements.'
                        : 'Add a new KYC document requirement.'}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={onSubmit} className="space-y-4">
                    <AppInput
                        id="doc-type-name"
                        label="Name"
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        error={form.errors.name}
                        required
                    />

                    <AppInput
                        id="doc-type-slug"
                        label="Slug (optional)"
                        placeholder="auto-generated from name"
                        value={form.data.slug}
                        onChange={(e) => form.setData('slug', e.target.value)}
                        error={form.errors.slug}
                    />

                    <div className="grid gap-2">
                        <Label htmlFor="doc-type-description">
                            Description
                        </Label>
                        <textarea
                            id="doc-type-description"
                            rows={3}
                            value={form.data.description}
                            onChange={(e) =>
                                form.setData('description', e.target.value)
                            }
                            className="flex w-full rounded-[10px] border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,border-color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20"
                        />
                        <InputError message={form.errors.description} />
                    </div>

                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="doc-req"
                            checked={form.data.is_required}
                            onCheckedChange={(v) =>
                                form.setData('is_required', v === true)
                            }
                        />
                        <Label htmlFor="doc-req">Required</Label>
                    </div>

                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="doc-exp"
                            checked={form.data.requires_expiry}
                            onCheckedChange={(v) =>
                                form.setData('requires_expiry', v === true)
                            }
                        />
                        <Label htmlFor="doc-exp">Requires expiry date</Label>
                    </div>

                    <div className="flex flex-col gap-2">
                        <AppButton
                            type="submit"
                            loading={form.processing}
                            icon={editingType ? <Save /> : <Plus />}
                            className="w-full"
                        >
                            {editingType ? 'Save Changes' : 'Add Document Type'}
                        </AppButton>
                        {editingType && (
                            <AppButton
                                type="button"
                                variant="destructive"
                                onClick={onCancelEdit}
                                className="w-full"
                            >
                                Cancel Editing
                            </AppButton>
                        )}
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
