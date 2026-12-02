import { Head, router, useForm } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes/admin';
import { index } from '@/routes/admin/pricing';
import {
    store as storeRule,
    toggle as toggleRule,
} from '@/routes/admin/pricing/rules';
import { upsert as upsertZoneRule } from '@/routes/admin/pricing/zone-rules';

type Props = {
    zoneRules: Array<{
        id: number;
        zone_id: number;
        zone_name: string | null;
        service_id: number;
        service_name: string | null;
        active: boolean;
        min_notice_minutes: number;
        instant_enabled: boolean;
        scheduled_enabled: boolean;
        capacity_limit: number | null;
    }>;
    pricingRules: Array<{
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
    }>;
    zones: Array<{ id: number; name: string; code: string }>;
    services: Array<{ id: number; name: string }>;
};

export default function PricingIndex({
    zoneRules,
    pricingRules,
    zones,
    services,
}: Props) {
    const zoneRuleForm = useForm({
        zone_id: String(zones[0]?.id ?? ''),
        service_id: String(services[0]?.id ?? ''),
        active: true,
        min_notice_minutes: '60',
        instant_enabled: true,
        scheduled_enabled: true,
        capacity_limit: '20',
    });

    const ruleForm = useForm({
        name: '',
        code: '',
        zone_id: '',
        service_id: '',
        modifier_type: 'percentage',
        modifier_value: '0',
        tax_rate_percent: '',
        platform_fee_amount: '',
        policy_version: 'v1',
        effective_from: new Date().toISOString().slice(0, 16),
    });

    return (
        <>
            <Head title="Pricing & Zone Rules" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Pricing & Zone Service Rules
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Configure zone availability rules and effective-dated
                        pricing policies.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Zone Service Availability</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    zoneRuleForm.post(upsertZoneRule().url, {
                                        preserveScroll: true,
                                    });
                                }}
                                className="space-y-3 border-b pb-4"
                            >
                                <div className="grid grid-cols-2 gap-3">
                                    <select
                                        value={zoneRuleForm.data.zone_id}
                                        onChange={(e) =>
                                            zoneRuleForm.setData(
                                                'zone_id',
                                                e.target.value,
                                            )
                                        }
                                        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                                    >
                                        {zones.map((z) => (
                                            <option
                                                key={z.id}
                                                value={String(z.id)}
                                            >
                                                {z.name}
                                            </option>
                                        ))}
                                    </select>
                                    <select
                                        value={zoneRuleForm.data.service_id}
                                        onChange={(e) =>
                                            zoneRuleForm.setData(
                                                'service_id',
                                                e.target.value,
                                            )
                                        }
                                        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                                    >
                                        {services.map((s) => (
                                            <option
                                                key={s.id}
                                                value={String(s.id)}
                                            >
                                                {s.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="flex flex-wrap gap-4 text-xs">
                                    <label className="flex items-center gap-2">
                                        <Checkbox
                                            checked={zoneRuleForm.data.active}
                                            onCheckedChange={(v) =>
                                                zoneRuleForm.setData(
                                                    'active',
                                                    v === true,
                                                )
                                            }
                                        />
                                        Active
                                    </label>
                                    <label className="flex items-center gap-2">
                                        <Checkbox
                                            checked={
                                                zoneRuleForm.data
                                                    .instant_enabled
                                            }
                                            onCheckedChange={(v) =>
                                                zoneRuleForm.setData(
                                                    'instant_enabled',
                                                    v === true,
                                                )
                                            }
                                        />
                                        Instant
                                    </label>
                                    <label className="flex items-center gap-2">
                                        <Checkbox
                                            checked={
                                                zoneRuleForm.data
                                                    .scheduled_enabled
                                            }
                                            onCheckedChange={(v) =>
                                                zoneRuleForm.setData(
                                                    'scheduled_enabled',
                                                    v === true,
                                                )
                                            }
                                        />
                                        Scheduled
                                    </label>
                                </div>
                                <Button type="submit" size="sm">
                                    Save Zone Rule
                                </Button>
                            </form>

                            <div className="divide-y">
                                {zoneRules.map((rule) => (
                                    <div
                                        key={rule.id}
                                        className="flex items-center justify-between py-2.5 text-sm"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                {rule.zone_name} →{' '}
                                                {rule.service_name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Instant:{' '}
                                                {rule.instant_enabled
                                                    ? 'Yes'
                                                    : 'No'}{' '}
                                                · Scheduled:{' '}
                                                {rule.scheduled_enabled
                                                    ? 'Yes'
                                                    : 'No'}
                                            </p>
                                        </div>
                                        <StatusBadge
                                            status={
                                                rule.active
                                                    ? 'active'
                                                    : 'offline'
                                            }
                                        />
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Effective-Dated Pricing Rules</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    ruleForm.post(storeRule().url, {
                                        preserveScroll: true,
                                        onSuccess: () =>
                                            ruleForm.reset('name', 'code'),
                                    });
                                }}
                                className="space-y-3 border-b pb-4"
                            >
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="grid gap-1">
                                        <Label>Rule Name</Label>
                                        <Input
                                            value={ruleForm.data.name}
                                            onChange={(e) =>
                                                ruleForm.setData(
                                                    'name',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                        />
                                    </div>
                                    <div className="grid gap-1">
                                        <Label>Code</Label>
                                        <Input
                                            value={ruleForm.data.code}
                                            onChange={(e) =>
                                                ruleForm.setData(
                                                    'code',
                                                    e.target.value.toUpperCase(),
                                                )
                                            }
                                            required
                                        />
                                        <InputError
                                            message={ruleForm.errors.code}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    <select
                                        value={ruleForm.data.modifier_type}
                                        onChange={(e) =>
                                            ruleForm.setData(
                                                'modifier_type',
                                                e.target.value,
                                            )
                                        }
                                        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                                    >
                                        <option value="percentage">
                                            Percentage
                                        </option>
                                        <option value="fixed_fee">
                                            Fixed Fee
                                        </option>
                                    </select>
                                    <Input
                                        placeholder="Modifier value"
                                        value={ruleForm.data.modifier_value}
                                        onChange={(e) =>
                                            ruleForm.setData(
                                                'modifier_value',
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                    <Input
                                        placeholder="Tax %"
                                        value={ruleForm.data.tax_rate_percent}
                                        onChange={(e) =>
                                            ruleForm.setData(
                                                'tax_rate_percent',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <Button type="submit" size="sm">
                                    Create Pricing Rule
                                </Button>
                            </form>

                            <div className="divide-y">
                                {pricingRules.map((rule) => (
                                    <div
                                        key={rule.id}
                                        className="flex items-center justify-between py-2.5 text-sm"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                {rule.name}{' '}
                                                <Badge variant="outline">
                                                    {rule.code}
                                                </Badge>
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {rule.modifier_type}:{' '}
                                                {rule.modifier_value} ·{' '}
                                                {rule.policy_version}
                                            </p>
                                        </div>
                                        <Button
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
                                            {rule.active
                                                ? 'Active'
                                                : 'Inactive'}
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

PricingIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Pricing & Zone Rules', href: index() },
    ],
};
