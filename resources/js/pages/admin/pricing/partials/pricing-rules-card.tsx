import { router, useForm } from '@inertiajs/react';
import { Pencil, Plus } from 'lucide-react';
import { type SyntheticEvent, useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import {
    store as storeRule,
    toggle as toggleRule,
    update as updateRule,
} from '@/routes/admin/pricing/rules';

export type PricingRuleItem = {
    id: number;
    name: string;
    code: string;
    zone_name: string;
    service_name: string;
    modifier_type: string;
    modifier_value: number;
    tax_rate_percent: number | null;
    platform_fee_amount: number | null;
    policy_version: string;
    effective_from: string;
    effective_until: string | null;
    active: boolean;
};

type Props = {
    pricingRules: PricingRuleItem[];
    zones: Array<{ id: number; name: string; code: string }>;
    services: Array<{ id: number; name: string }>;
};

export function PricingRulesCard({ pricingRules, zones, services }: Props) {
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<PricingRuleItem | null>(null);

    const form = useForm<{
        name: string;
        code: string;
        zone_id: string;
        service_id: string | null;
        modifier_type: string;
        modifier_value: string;
        policy_version: string;
        effective_from: string;
    }>({
        name: '',
        code: '',
        zone_id: String(zones[0]?.id ?? ''),
        service_id: null,
        modifier_type: 'percentage',
        modifier_value: '0',
        policy_version: 'v1',
        effective_from: new Date().toISOString().slice(0, 16),
    });

    function openCreate() {
        setEditing(null);
        form.setData({
            name: '',
            code: '',
            zone_id: String(zones[0]?.id ?? ''),
            service_id: null,
            modifier_type: 'percentage',
            modifier_value: '0',
            policy_version: 'v1',
            effective_from: new Date().toISOString().slice(0, 16),
        });
        form.clearErrors();
        setOpen(true);
    }

    function openEdit(rule: PricingRuleItem) {
        setEditing(rule);
        const matchedZone = zones.find((z) => z.name === rule.zone_name);
        const matchedService = services.find(
            (s) => s.name === rule.service_name,
        );
        form.setData({
            name: rule.name,
            code: rule.code,
            zone_id: String(matchedZone?.id ?? zones[0]?.id ?? ''),
            service_id: matchedService ? String(matchedService.id) : null,
            modifier_type: rule.modifier_type,
            modifier_value: String(rule.modifier_value),
            policy_version: rule.policy_version,
            effective_from: rule.effective_from.slice(0, 16),
        });
        form.clearErrors();
        setOpen(true);
    }

    function closeDrawer() {
        setOpen(false);
        setEditing(null);
        form.clearErrors();
    }

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        if (editing) {
            form.put(updateRule.url(editing.id), {
                preserveScroll: true,
                onSuccess: () => closeDrawer(),
            });
            return;
        }
        form.post(storeRule().url, {
            preserveScroll: true,
            onSuccess: () => closeDrawer(),
        });
    }

    return (
        <>
            <Card>
                <CardHeader className="flex flex-row items-start justify-between gap-4">
                    <div className="space-y-1">
                        <CardTitle className="text-base">
                            Zone pricing overrides
                        </CardTitle>
                        <CardDescription>
                            Override price modifiers, tax rates, and platform
                            fees per zone and service.
                        </CardDescription>
                    </div>
                    <AppButton
                        type="button"
                        size="sm"
                        icon={<Plus />}
                        onClick={openCreate}
                    >
                        Add pricing rule
                    </AppButton>
                </CardHeader>
                <CardContent>
                    <div className="divide-y divide-border">
                        {pricingRules.length === 0 ? (
                            <p className="py-6 text-sm text-muted-foreground">
                                No pricing overrides configured yet.
                            </p>
                        ) : (
                            pricingRules.map((rule) => (
                                <div
                                    key={rule.id}
                                    className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                                >
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-medium text-foreground">
                                            {rule.name} ({rule.code})
                                        </p>
                                        <p className="text-xs text-muted-foreground tabular-nums">
                                            {rule.zone_name} —{' '}
                                            {rule.service_name} —{' '}
                                            {rule.modifier_type}:{' '}
                                            {rule.modifier_value}
                                        </p>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-2">
                                        <StatusBadge
                                            status={
                                                rule.active
                                                    ? 'active'
                                                    : 'inactive'
                                            }
                                        />
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => openEdit(rule)}
                                            title="Edit"
                                        >
                                            <Pencil className="h-3.5 w-3.5" />
                                        </AppButton>
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                                router.patch(
                                                    toggleRule.url(rule.id),
                                                    {},
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            {rule.active ? 'Disable' : 'Enable'}
                                        </AppButton>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </CardContent>
            </Card>

            <Sheet
                open={open}
                onOpenChange={(nextOpen) => {
                    if (!nextOpen) {
                        closeDrawer();
                    }
                }}
            >
                <SheetContent className="sm:max-w-md">
                    <SheetHeader>
                        <SheetTitle>
                            {editing
                                ? 'Edit pricing rule'
                                : 'Add pricing rule'}
                        </SheetTitle>
                        <SheetDescription>
                            Override pricing modifiers for a specific zone and
                            service.
                        </SheetDescription>
                    </SheetHeader>

                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-1 flex-col gap-5 overflow-y-auto p-4 pt-0"
                    >
                        <AppInput
                            label="Rule name"
                            placeholder="Peak Zone Surge"
                            value={form.data.name}
                            onChange={(e) =>
                                form.setData('name', e.target.value)
                            }
                            error={form.errors.name}
                            required
                        />
                        <AppInput
                            label="Code"
                            placeholder="KTM_PEAK_10"
                            value={form.data.code}
                            onChange={(e) =>
                                form.setData('code', e.target.value)
                            }
                            error={form.errors.code}
                            required
                        />
                        <AppSelect
                            label="Zone"
                            value={form.data.zone_id}
                            onValueChange={(v) => form.setData('zone_id', v)}
                            options={zones.map((z) => ({
                                value: String(z.id),
                                label: z.name,
                            }))}
                            error={form.errors.zone_id}
                        />
                        <AppSelect
                            label="Service"
                            value={form.data.service_id ?? 'all'}
                            onValueChange={(v) =>
                                form.setData(
                                    'service_id',
                                    v === 'all' ? null : v,
                                )
                            }
                            options={[
                                { value: 'all', label: 'All services' },
                                ...services.map((s) => ({
                                    value: String(s.id),
                                    label: s.name,
                                })),
                            ]}
                            error={form.errors.service_id}
                        />
                        <AppSelect
                            label="Modifier type"
                            value={form.data.modifier_type}
                            onValueChange={(v) =>
                                form.setData('modifier_type', v)
                            }
                            options={[
                                {
                                    value: 'percentage',
                                    label: 'Percentage (%)',
                                },
                                { value: 'fixed_fee', label: 'Fixed Fee' },
                            ]}
                            error={form.errors.modifier_type}
                        />
                        <AppInput
                            label="Modifier value"
                            type="number"
                            step="0.01"
                            value={form.data.modifier_value}
                            onChange={(e) =>
                                form.setData('modifier_value', e.target.value)
                            }
                            error={form.errors.modifier_value}
                        />

                        <SheetFooter className="mt-auto px-0">
                            <AppButton
                                type="button"
                                variant="outline"
                                onClick={closeDrawer}
                            >
                                Cancel
                            </AppButton>
                            <AppButton type="submit" loading={form.processing}>
                                {editing
                                    ? 'Update pricing rule'
                                    : 'Create pricing rule'}
                            </AppButton>
                        </SheetFooter>
                    </form>
                </SheetContent>
            </Sheet>
        </>
    );
}
