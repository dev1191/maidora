import { router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { type SyntheticEvent, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppAlertDialog } from '@/components/app-alert-dialog';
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
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    destroy as destroyZoneRule,
    update as updateZoneRule,
    upsert as upsertZoneRule,
} from '@/routes/admin/pricing/zone-rules';

export type ZoneRuleItem = {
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
};

type Props = {
    zoneRules: ZoneRuleItem[];
    zones: Array<{ id: number; name: string; code: string }>;
    services: Array<{ id: number; name: string }>;
};

export function ZoneAvailabilityCard({ zoneRules, zones, services }: Props) {
    const { t } = useTranslation('admin');
    const [open, setOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [search, setSearch] = useState('');
    const [zoneFilter, setZoneFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const form = useForm({
        zone_id: String(zones[0]?.id ?? ''),
        service_id: String(services[0]?.id ?? ''),
        active: true,
        min_notice_minutes: '60',
        instant_enabled: true,
        scheduled_enabled: true,
        capacity_limit: '',
    });

    function openCreate() {
        setEditingId(null);
        form.setData({
            zone_id: String(zones[0]?.id ?? ''),
            service_id: String(services[0]?.id ?? ''),
            active: true,
            min_notice_minutes: '60',
            instant_enabled: true,
            scheduled_enabled: true,
            capacity_limit: '',
        });
        form.clearErrors();
        setOpen(true);
    }

    function openEdit(rule: ZoneRuleItem) {
        setEditingId(rule.id);
        form.setData({
            zone_id: String(rule.zone_id),
            service_id: String(rule.service_id),
            active: rule.active,
            min_notice_minutes: String(rule.min_notice_minutes),
            instant_enabled: rule.instant_enabled,
            scheduled_enabled: rule.scheduled_enabled,
            capacity_limit:
                rule.capacity_limit !== null ? String(rule.capacity_limit) : '',
        });
        form.clearErrors();
        setOpen(true);
    }

    function closeDrawer() {
        setOpen(false);
        setEditingId(null);
        form.clearErrors();
    }

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingId !== null) {
            form.put(updateZoneRule.url(editingId), {
                preserveScroll: true,
                onSuccess: () => closeDrawer(),
            });

            return;
        }

        form.post(upsertZoneRule().url, {
            preserveScroll: true,
            onSuccess: () => closeDrawer(),
        });
    }

    const filteredRules = useMemo(() => {
        const query = search.trim().toLowerCase();

        return zoneRules.filter((rule) => {
            if (zoneFilter !== 'all' && String(rule.zone_id) !== zoneFilter) {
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

            const service = (rule.service_name ?? '').toLowerCase();
            const zone = (rule.zone_name ?? '').toLowerCase();

            return service.includes(query) || zone.includes(query);
        });
    }, [zoneRules, search, zoneFilter, statusFilter]);

    const columns = useMemo<AppDataTableColumnDef<ZoneRuleItem>[]>(
        () => [
            {
                accessorKey: 'service_name',
                header: t('pricing.zone_availability.table.service'),
                cell: ({ row }) => (
                    <span className="font-medium text-foreground">
                        {row.original.service_name ??
                            t('pricing.zone_availability.table.service')}
                    </span>
                ),
            },
            {
                accessorKey: 'zone_name',
                header: t('pricing.zone_availability.table.zone'),
                cell: ({ row }) => (
                    <span className="text-sm text-muted-foreground">
                        {row.original.zone_name ??
                            t('pricing.zone_availability.table.zone')}
                    </span>
                ),
            },
            {
                accessorKey: 'min_notice_minutes',
                header: t('pricing.zone_availability.table.notice'),
                cell: ({ row }) => (
                    <span className="text-sm tabular-nums">
                        {row.original.min_notice_minutes}m
                    </span>
                ),
            },
            {
                accessorKey: 'instant_enabled',
                header: t('pricing.zone_availability.table.instant'),
                cell: ({ row }) => (
                    <span className="text-sm text-muted-foreground">
                        {row.original.instant_enabled
                            ? t('pricing.zone_availability.table.yes')
                            : t('pricing.zone_availability.table.no')}
                    </span>
                ),
            },
            {
                accessorKey: 'scheduled_enabled',
                header: t('pricing.zone_availability.table.scheduled'),
                cell: ({ row }) => (
                    <span className="text-sm text-muted-foreground">
                        {row.original.scheduled_enabled
                            ? t('pricing.zone_availability.table.yes')
                            : t('pricing.zone_availability.table.no')}
                    </span>
                ),
            },
            {
                accessorKey: 'capacity_limit',
                header: t('pricing.zone_availability.table.capacity'),
                cell: ({ row }) => (
                    <span className="text-sm text-muted-foreground tabular-nums">
                        {row.original.capacity_limit ??
                            t('pricing.zone_availability.table.unlimited')}
                    </span>
                ),
            },
            {
                accessorKey: 'active',
                header: t('pricing.zone_availability.table.status'),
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
                        {t('pricing.zone_availability.table.actions')}
                    </div>
                ),
                cell: ({ row }) => {
                    const rule = row.original;

                    return (
                        <div className="flex justify-end gap-1">
                            <AppButton
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => openEdit(rule)}
                                title="Edit"
                            >
                                <Pencil className="h-3.5 w-3.5" />
                            </AppButton>
                            <AppAlertDialog
                                title={t(
                                    'pricing.zone_availability.table.delete_zone_rule',
                                )}
                                description={t(
                                    'pricing.zone_availability.table.delete_confirm',
                                    {
                                        service:
                                            rule.service_name ??
                                            t(
                                                'pricing.zone_availability.table.service',
                                            ),
                                        zone:
                                            rule.zone_name ??
                                            t(
                                                'pricing.zone_availability.table.zone',
                                            ),
                                    },
                                )}
                                onConfirm={() => {
                                    if (editingId === rule.id) {
                                        closeDrawer();
                                    }
                                    router.delete(
                                        destroyZoneRule.url(rule.id),
                                        { preserveScroll: true },
                                    );
                                }}
                                trigger={
                                    <AppButton
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        title={t(
                                            'pricing.zone_availability.table.delete_title',
                                        )}
                                        className="text-destructive hover:bg-destructive/10 hover:text-destructive active:bg-destructive/20"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </AppButton>
                                }
                            />
                        </div>
                    );
                },
            },
        ],
        [editingId],
    );

    return (
        <>
            <Card>
                <CardHeader className="flex flex-row items-start justify-between gap-4">
                    <div className="space-y-1">
                        <CardTitle className="text-base">
                            {t('pricing.zone_availability.title')}
                        </CardTitle>
                        <CardDescription>
                            {t('pricing.zone_availability.subtitle')}
                        </CardDescription>
                    </div>
                    <AppButton
                        type="button"
                        size="sm"
                        icon={<Plus />}
                        onClick={openCreate}
                    >
                        {t('pricing.zone_availability.btn_add')}
                    </AppButton>
                </CardHeader>
                <CardContent>
                    <AppDataTable
                        columns={columns}
                        data={filteredRules}
                        emptyMessage={t('pricing.zone_availability.empty')}
                        toolbar={
                            <div className="flex flex-wrap items-center gap-2">
                                <Input
                                    placeholder={t(
                                        'pricing.zone_availability.placeholder_search',
                                    )}
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-60"
                                />
                                <AppSelect
                                    containerClassName="w-44"
                                    value={zoneFilter}
                                    onValueChange={setZoneFilter}
                                    placeholder="All zones"
                                    options={[
                                        { value: 'all', label: 'All zones' },
                                        ...zones.map((z) => ({
                                            value: String(z.id),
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
                    editingId !== null
                        ? t('pricing.zone_availability.form.title_edit')
                        : t('pricing.zone_availability.form.title')
                }
                description={t('pricing.zone_availability.form.description')}
                footer={
                    <div className="flex items-center justify-end gap-2">
                        <AppButton
                            type="button"
                            variant="outline"
                            onClick={closeDrawer}
                        >
                            {t('pricing.zone_availability.form.btn_cancel')}
                        </AppButton>
                        <AppButton
                            type="submit"
                            form="zone-rule-form"
                            loading={form.processing}
                        >
                            {editingId !== null
                                ? t('pricing.zone_availability.form.btn_update')
                                : t('pricing.zone_availability.form.btn_save')}
                        </AppButton>
                    </div>
                }
            >
                <form
                    id="zone-rule-form"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                >
                    <AppSelect
                        label={t('pricing.zone_availability.form.label_zone')}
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
                            'pricing.zone_availability.form.label_service',
                        )}
                        value={form.data.service_id}
                        onValueChange={(v) => form.setData('service_id', v)}
                        options={services.map((s) => ({
                            value: String(s.id),
                            label: s.name,
                        }))}
                        error={form.errors.service_id}
                    />
                    <AppInput
                        label={t(
                            'pricing.zone_availability.form.label_min_notice',
                        )}
                        type="number"
                        min="0"
                        value={form.data.min_notice_minutes}
                        onChange={(e) =>
                            form.setData('min_notice_minutes', e.target.value)
                        }
                        error={form.errors.min_notice_minutes}
                    />
                    <AppInput
                        label={t(
                            'pricing.zone_availability.form.label_capacity',
                        )}
                        type="number"
                        min="1"
                        placeholder={t(
                            'pricing.zone_availability.form.placeholder_capacity',
                        )}
                        value={form.data.capacity_limit}
                        onChange={(e) =>
                            form.setData('capacity_limit', e.target.value)
                        }
                        error={form.errors.capacity_limit}
                    />

                    <div className="flex flex-col gap-3 pt-1">
                        <label className="flex cursor-pointer items-center gap-2 text-sm">
                            <Checkbox
                                checked={form.data.active}
                                onCheckedChange={(v) =>
                                    form.setData('active', v === true)
                                }
                            />
                            <Label className="cursor-pointer font-normal">
                                {t('pricing.zone_availability.form.active')}
                            </Label>
                        </label>
                        <label className="flex cursor-pointer items-center gap-2 text-sm">
                            <Checkbox
                                checked={form.data.instant_enabled}
                                onCheckedChange={(v) =>
                                    form.setData('instant_enabled', v === true)
                                }
                            />
                            <Label className="cursor-pointer font-normal">
                                {t(
                                    'pricing.zone_availability.form.instant_bookings',
                                )}
                            </Label>
                        </label>
                        <label className="flex cursor-pointer items-center gap-2 text-sm">
                            <Checkbox
                                checked={form.data.scheduled_enabled}
                                onCheckedChange={(v) =>
                                    form.setData(
                                        'scheduled_enabled',
                                        v === true,
                                    )
                                }
                            />
                            <Label className="cursor-pointer font-normal">
                                {t(
                                    'pricing.zone_availability.form.scheduled_bookings',
                                )}
                            </Label>
                        </label>
                    </div>
                </form>
            </AppDrawer>
        </>
    );
}
