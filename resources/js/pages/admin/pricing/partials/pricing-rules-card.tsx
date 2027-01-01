import { router, useForm } from '@inertiajs/react';
import { Pencil, Plus } from 'lucide-react';
import { type SyntheticEvent, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import {
    AppDataTable,
    type AppDataTableColumnDef,
} from '@/components/app-datatable';
import { AppDrawer } from '@/components/app-drawer';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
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
    const { t } = useTranslation('admin');
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<PricingRuleItem | null>(null);
    const [search, setSearch] = useState('');
    const [zoneFilter, setZoneFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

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

    const filteredRules = useMemo(() => {
        const query = search.trim().toLowerCase();

        return pricingRules.filter((rule) => {
            if (zoneFilter !== 'all' && rule.zone_name !== zoneFilter) {
                return false;
            }
            if (statusFilter === 'active' && !rule.active) {
                return false;
            }
            if (statusFilter === 'inactive' && rule.active) {
                return false;
            }
            if (query === '') {
                return true;
            }

            return (
                rule.name.toLowerCase().includes(query) ||
                rule.code.toLowerCase().includes(query) ||
                rule.zone_name.toLowerCase().includes(query) ||
                rule.service_name.toLowerCase().includes(query)
            );
        });
    }, [pricingRules, search, zoneFilter, statusFilter]);

    const columns = useMemo<AppDataTableColumnDef<PricingRuleItem>[]>(
        () => [
            {
                accessorKey: 'name',
                header: t('pricing.pricing_overrides.table.rule'),
                cell: ({ row }) => (
                    <div>
                        <p className="font-medium text-foreground">
                            {row.original.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {row.original.code}
                        </p>
                    </div>
                ),
            },
            {
                accessorKey: 'zone_name',
                header: t('pricing.pricing_overrides.table.zone'),
                cell: ({ row }) => (
                    <span className="text-sm text-muted-foreground">
                        {row.original.zone_name}
                    </span>
                ),
            },
            {
                accessorKey: 'service_name',
                header: t('pricing.pricing_overrides.table.service'),
                cell: ({ row }) => (
                    <span className="text-sm text-muted-foreground">
                        {row.original.service_name}
                    </span>
                ),
            },
            {
                accessorKey: 'modifier_value',
                header: t('pricing.pricing_overrides.table.modifier'),
                cell: ({ row }) => (
                    <span className="text-sm tabular-nums">
                        {row.original.modifier_type === 'percentage'
                            ? `${row.original.modifier_value}%`
                            : row.original.modifier_value}
                    </span>
                ),
            },
            {
                accessorKey: 'policy_version',
                header: t('pricing.pricing_overrides.table.version'),
                cell: ({ row }) => (
                    <span className="text-xs text-muted-foreground">
                        {row.original.policy_version}
                    </span>
                ),
            },
            {
                accessorKey: 'active',
                header: t('pricing.pricing_overrides.table.status'),
                cell: ({ row }) => (
                    <StatusBadge
                        status={row.original.active ? 'active' : 'inactive'}
                    />
                ),
            },
            {
                id: 'actions',
                enableSorting: false,
                enableHiding: false,
                header: () => (
                    <div className="text-right">
                        {t('pricing.pricing_overrides.table.actions')}
                    </div>
                ),
                cell: ({ row }) => {
                    const rule = row.original;

                    return (
                        <div className="flex justify-end gap-2">
                            <AppButton
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => openEdit(rule)}
                                title={t(
                                    'pricing.pricing_overrides.table.edit_title',
                                )}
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
                                {rule.active
                                    ? t(
                                          'pricing.pricing_overrides.table.disable',
                                      )
                                    : t(
                                          'pricing.pricing_overrides.table.enable',
                                      )}
                            </AppButton>
                        </div>
                    );
                },
            },
        ],
        [],
    );

    return (
        <>
            <Card>
                <CardHeader className="flex flex-row items-start justify-between gap-4">
                    <div className="space-y-1">
                        <CardTitle className="text-base">
                            {t('pricing.pricing_overrides.title')}
                        </CardTitle>
                        <CardDescription>
                            {t('pricing.pricing_overrides.subtitle')}
                        </CardDescription>
                    </div>
                    <AppButton
                        type="button"
                        size="sm"
                        icon={<Plus />}
                        onClick={openCreate}
                    >
                        {t('pricing.pricing_overrides.btn_add')}
                    </AppButton>
                </CardHeader>
                <CardContent>
                    <AppDataTable
                        columns={columns}
                        data={filteredRules}
                        emptyMessage={t('pricing.pricing_overrides.empty')}
                        toolbar={
                            <div className="flex flex-wrap items-center gap-2">
                                <Input
                                    placeholder={t(
                                        'pricing.pricing_overrides.placeholder_search',
                                    )}
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-64"
                                />
                                <AppSelect
                                    containerClassName="w-44"
                                    value={zoneFilter}
                                    onValueChange={setZoneFilter}
                                    placeholder="All zones"
                                    options={[
                                        { value: 'all', label: 'All zones' },
                                        ...zones.map((z) => ({
                                            value: z.name,
                                            label: z.name,
                                        })),
                                    ]}
                                />
                                <AppSelect
                                    containerClassName="w-36"
                                    value={statusFilter}
                                    onValueChange={setStatusFilter}
                                    placeholder="All statuses"
                                    options={[
                                        { value: 'all', label: 'All statuses' },
                                        { value: 'active', label: 'Active' },
                                        {
                                            value: 'inactive',
                                            label: 'Inactive',
                                        },
                                    ]}
                                />
                            </div>
                        }
                    />
                </CardContent>
            </Card>

            <AppDrawer
                open={open}
                onOpenChange={(nextOpen) => {
                    if (!nextOpen) {
                        closeDrawer();
                    }
                }}
                title={
                    editing
                        ? t('pricing.pricing_overrides.form.title_edit')
                        : t('pricing.pricing_overrides.form.title')
                }
                description={t('pricing.pricing_overrides.form.description')}
                footer={
                    <div className="flex items-center justify-end gap-2">
                        <AppButton
                            type="button"
                            variant="outline"
                            onClick={closeDrawer}
                        >
                            {t('pricing.pricing_overrides.form.btn_cancel')}
                        </AppButton>
                        <AppButton
                            type="submit"
                            form="pricing-rule-form"
                            loading={form.processing}
                        >
                            {editing
                                ? t('pricing.pricing_overrides.form.btn_update')
                                : t(
                                      'pricing.pricing_overrides.form.btn_create',
                                  )}
                        </AppButton>
                    </div>
                }
            >
                <form
                    id="pricing-rule-form"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                >
                    <AppInput
                        label={t(
                            'pricing.pricing_overrides.form.label_rule_name',
                        )}
                        placeholder={t(
                            'pricing.pricing_overrides.form.placeholder_rule_name',
                        )}
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        error={form.errors.name}
                        required
                    />
                    <AppInput
                        label={t('pricing.pricing_overrides.form.label_code')}
                        placeholder={t(
                            'pricing.pricing_overrides.form.placeholder_code',
                        )}
                        value={form.data.code}
                        onChange={(e) => form.setData('code', e.target.value)}
                        error={form.errors.code}
                        required
                    />
                    <AppSelect
                        label={t('pricing.pricing_overrides.form.label_zone')}
                        value={form.data.zone_id}
                        onValueChange={(v) => form.setData('zone_id', v)}
                        options={zones.map((z) => ({
                            value: String(z.id),
                            label: z.name,
                        }))}
                        error={form.errors.zone_id}
                    />
                    <AppSelect
                        label={t(
                            'pricing.pricing_overrides.form.label_service',
                        )}
                        value={form.data.service_id ?? 'all'}
                        onValueChange={(v) =>
                            form.setData('service_id', v === 'all' ? null : v)
                        }
                        options={[
                            {
                                value: 'all',
                                label: t(
                                    'pricing.pricing_overrides.form.option_all_services',
                                ),
                            },
                            ...services.map((s) => ({
                                value: String(s.id),
                                label: s.name,
                            })),
                        ]}
                        error={form.errors.service_id}
                    />
                    <AppSelect
                        label={t(
                            'pricing.pricing_overrides.form.label_modifier_type',
                        )}
                        value={form.data.modifier_type}
                        onValueChange={(v) => form.setData('modifier_type', v)}
                        options={[
                            {
                                value: 'percentage',
                                label: t(
                                    'pricing.pricing_overrides.form.option_percentage',
                                ),
                            },
                            {
                                value: 'fixed_fee',
                                label: t(
                                    'pricing.pricing_overrides.form.option_fixed_fee',
                                ),
                            },
                        ]}
                        error={form.errors.modifier_type}
                    />
                    <AppInput
                        label={t(
                            'pricing.pricing_overrides.form.label_modifier_value',
                        )}
                        type="number"
                        step="0.01"
                        value={form.data.modifier_value}
                        onChange={(e) =>
                            form.setData('modifier_value', e.target.value)
                        }
                        error={form.errors.modifier_value}
                    />
                </form>
            </AppDrawer>
        </>
    );
}
