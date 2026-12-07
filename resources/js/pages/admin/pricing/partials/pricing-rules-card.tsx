import { router, useForm } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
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
    const [editing, setEditing] = useState<PricingRuleItem | null>(null);
    const form = useForm({
        name: '',
        code: '',
        zone_id: String(zones[0]?.id ?? ''),
        service_id: String(services[0]?.id ?? ''),
        modifier_type: 'percentage',
        modifier_value: '0',
        policy_version: 'v1',
        effective_from: new Date().toISOString().slice(0, 16),
    });

    function startEdit(rule: PricingRuleItem) {
        setEditing(rule);
        const matchedZone = zones.find((z) => z.name === rule.zone_name);
        const matchedService = services.find(
            (s) => s.name === rule.service_name,
        );
        form.setData({
            name: rule.name,
            code: rule.code,
            zone_id: String(matchedZone?.id ?? zones[0]?.id ?? ''),
            service_id: String(matchedService?.id ?? services[0]?.id ?? ''),
            modifier_type: rule.modifier_type,
            modifier_value: String(rule.modifier_value),
            policy_version: rule.policy_version,
            effective_from: rule.effective_from.slice(0, 16),
        });
    }

    function cancelEdit() {
        setEditing(null);
        form.reset();
        form.clearErrors();
    }

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        if (editing) {
            form.put(updateRule.url(editing.id), {
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            });
            return;
        }
        form.post(storeRule().url, {
            preserveScroll: true,
            onSuccess: () => {
                form.setData('name', '');
                form.setData('code', '');
            },
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">
                    Zone Pricing Overrides
                </CardTitle>
                <CardDescription>
                    Override price modifiers, tax rates, and platform fees per
                    zone and service.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <AppInput
                            label="Rule Name"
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
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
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
                            value={form.data.service_id}
                            onValueChange={(v) => form.setData('service_id', v)}
                            options={services.map((s) => ({
                                value: String(s.id),
                                label: s.name,
                            }))}
                            error={form.errors.service_id}
                        />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <AppSelect
                            label="Modifier Type"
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
                            label="Modifier Value"
                            type="number"
                            step="0.01"
                            value={form.data.modifier_value}
                            onChange={(e) =>
                                form.setData('modifier_value', e.target.value)
                            }
                            error={form.errors.modifier_value}
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <AppButton
                            type="submit"
                            size="sm"
                            disabled={form.processing}
                        >
                            {editing
                                ? 'Update Pricing Rule'
                                : 'Create Pricing Rule'}
                        </AppButton>
                        {editing && (
                            <AppButton
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={cancelEdit}
                            >
                                Cancel
                            </AppButton>
                        )}
                    </div>
                </form>

                <div className="divide-y divide-border border-t border-border pt-2">
                    {pricingRules.length === 0 ? (
                        <p className="py-4 text-sm text-muted-foreground">
                            No pricing overrides configured yet.
                        </p>
                    ) : (
                        pricingRules.map((rule) => (
                            <div
                                key={rule.id}
                                className="flex items-center justify-between gap-3 py-3 last:pb-0"
                            >
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        {rule.name} ({rule.code})
                                    </p>
                                    <p className="text-xs text-muted-foreground tabular-nums">
                                        {rule.zone_name} — {rule.service_name} —{' '}
                                        {rule.modifier_type}:{' '}
                                        {rule.modifier_value}
                                    </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                    <StatusBadge
                                        status={
                                            rule.active ? 'active' : 'inactive'
                                        }
                                    />
                                    <AppButton
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => startEdit(rule)}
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
    );
}
