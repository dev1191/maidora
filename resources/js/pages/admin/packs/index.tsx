import { Head, router, useForm } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import InputError from '@/components/input-error';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type PackRow = {
    id: number;
    name: string;
    description: string | null;
    visit_count: number;
    duration_minutes: number;
    validity_days: number;
    price: number;
    original_price: number | null;
    is_active: boolean;
};

export default function AdminPacksIndex({ packs }: { packs: PackRow[] }) {
    const form = useForm({
        name: '',
        description: '',
        visit_count: 3,
        duration_minutes: 60,
        validity_days: 30,
        price: 99,
        original_price: 897,
        is_active: true,
    });

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        form.post('/admin/packs', {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    }

    return (
        <>
            <Head title="Service Packs" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Service Packs
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Manage multi-visit starter packs and passes for
                        customers.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Create Service Pack</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-3">
                                <AppInput
                                    label="Name"
                                    value={form.data.name}
                                    onChange={(e) =>
                                        form.setData('name', e.target.value)
                                    }
                                    error={form.errors.name}
                                    required
                                />
                                <div className="grid gap-2">
                                    <Label htmlFor="description">
                                        Description
                                    </Label>
                                    <Textarea
                                        id="description"
                                        rows={3}
                                        value={form.data.description}
                                        onChange={(e) =>
                                            form.setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Describe what this pack includes..."
                                        aria-invalid={Boolean(
                                            form.errors.description,
                                        )}
                                    />
                                    <InputError
                                        message={form.errors.description}
                                    />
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
                                    />
                                    <AppInput
                                        label="Price (₹)"
                                        type="number"
                                        min={0}
                                        value={form.data.price}
                                        onChange={(e) =>
                                            form.setData(
                                                'price',
                                                Number(e.target.value),
                                            )
                                        }
                                    />
                                </div>
                                <AppButton
                                    type="submit"
                                    className="w-full"
                                    loading={form.processing}
                                >
                                    Create Pack
                                </AppButton>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Active Packs</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {packs.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    No service packs yet.
                                </p>
                            ) : (
                                packs.map((pack) => (
                                    <div
                                        key={pack.id}
                                        className="flex items-center justify-between rounded-lg border p-3 text-sm"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                {pack.name}
                                            </p>
                                            {pack.description && (
                                                <p className="text-xs text-muted-foreground">
                                                    {pack.description}
                                                </p>
                                            )}
                                            <p className="text-xs text-muted-foreground">
                                                {pack.visit_count} visits ·{' '}
                                                {pack.duration_minutes} min ·{' '}
                                                {pack.validity_days} days · ₹
                                                {pack.price}
                                            </p>
                                        </div>
                                        <AppButton
                                            size="sm"
                                            variant="ghost"
                                            aria-label="Delete pack"
                                            onClick={() =>
                                                router.delete(
                                                    `/admin/packs/${pack.id}`,
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            <Trash2 className="size-4 text-destructive" />
                                        </AppButton>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
