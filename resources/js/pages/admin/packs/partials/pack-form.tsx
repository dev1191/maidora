import type { InertiaFormProps } from '@inertiajs/react';
import { Plus, Save } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import InputError from '@/components/input-error';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export type PackFormData = {
    name: string;
    description: string;
    visit_count: number;
    duration_minutes: number;
    validity_days: number;
    price: number;
    original_price: number;
    is_active: boolean;
};

export const DEFAULT_PACK_FORM: PackFormData = {
    name: '',
    description: '',
    visit_count: 3,
    duration_minutes: 60,
    validity_days: 30,
    price: 99,
    original_price: 897,
    is_active: true,
};

type Props = {
    form: InertiaFormProps<PackFormData>;
    editingId: number | null;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    onReset: () => void;
};

export function PackFormPartial({
    form,
    editingId,
    onSubmit,
    onReset,
}: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    {editingId !== null
                        ? 'Edit Service Pack'
                        : 'Create Service Pack'}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={onSubmit} className="space-y-3">
                    <AppInput
                        label="Name"
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        error={form.errors.name}
                        required
                    />
                    <div className="grid gap-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            rows={3}
                            value={form.data.description}
                            onChange={(e) =>
                                form.setData('description', e.target.value)
                            }
                            placeholder="Describe what this pack includes..."
                            aria-invalid={Boolean(form.errors.description)}
                        />
                        <InputError message={form.errors.description} />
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
                                form.setData('price', Number(e.target.value))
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
                                form.setData('is_active', checked === true)
                            }
                        />
                        <Label htmlFor="is_active">Active</Label>
                    </div>
                    <div className="flex flex-col gap-2">
                        <AppButton
                            type="submit"
                            className="w-full"
                            loading={form.processing}
                            icon={editingId !== null ? <Save /> : <Plus />}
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
                                onClick={onReset}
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
