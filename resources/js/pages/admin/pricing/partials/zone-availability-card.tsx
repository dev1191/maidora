import { router, useForm } from '@inertiajs/react';
import { Pencil, Trash2 } from 'lucide-react';
import { type SyntheticEvent, useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppAlertDialog } from '@/components/app-alert-dialog';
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
import { Checkbox } from '@/components/ui/checkbox';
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
    const [editingId, setEditingId] = useState<number | null>(null);

    const form = useForm({
        zone_id: String(zones[0]?.id ?? ''),
        service_id: String(services[0]?.id ?? ''),
        active: true,
        min_notice_minutes: '60',
        instant_enabled: true,
        scheduled_enabled: true,
        capacity_limit: '',
    });

    function startEdit(rule: ZoneRuleItem) {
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
    }

    function cancelEdit() {
        setEditingId(null);
        form.reset();
        form.clearErrors();
    }

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingId !== null) {
            form.put(updateZoneRule.url(editingId), {
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            });

            return;
        }

        form.post(upsertZoneRule().url, {
            preserveScroll: true,
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">
                    Zone Service Availability
                </CardTitle>
                <CardDescription>
                    Enable or restrict instant and scheduled bookings per zone.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-4">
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
                        <AppInput
                            label="Min Notice (mins)"
                            type="number"
                            min="0"
                            value={form.data.min_notice_minutes}
                            onChange={(e) =>
                                form.setData(
                                    'min_notice_minutes',
                                    e.target.value,
                                )
                            }
                            error={form.errors.min_notice_minutes}
                        />
                        <AppInput
                            label="Capacity Limit (optional)"
                            type="number"
                            min="1"
                            placeholder="Unlimited"
                            value={form.data.capacity_limit}
                            onChange={(e) =>
                                form.setData('capacity_limit', e.target.value)
                            }
                            error={form.errors.capacity_limit}
                        />
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <label className="flex cursor-pointer items-center gap-2 text-sm">
                            <Checkbox
                                checked={form.data.active}
                                onCheckedChange={(v) =>
                                    form.setData('active', v === true)
                                }
                            />
                            <Label className="cursor-pointer font-normal">
                                Active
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
                                Instant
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
                                Scheduled
                            </Label>
                        </label>
                    </div>

                    <div className="flex items-center gap-2">
                        <AppButton
                            type="submit"
                            size="sm"
                            disabled={form.processing}
                        >
                            {editingId !== null
                                ? 'Update Zone Rule'
                                : 'Save Zone Rule'}
                        </AppButton>
                        {editingId !== null && (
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
                    {zoneRules.length === 0 ? (
                        <p className="py-4 text-sm text-muted-foreground">
                            No zone availability rules configured yet.
                        </p>
                    ) : (
                        zoneRules.map((rule) => (
                            <div
                                key={rule.id}
                                className={`flex items-center justify-between gap-3 py-3 last:pb-0 ${
                                    editingId === rule.id
                                        ? 'rounded-[10px] bg-secondary/50 px-3'
                                        : ''
                                }`}
                            >
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        {rule.service_name ?? 'Service'} —{' '}
                                        {rule.zone_name ?? 'Zone'}
                                    </p>
                                    <p className="text-xs text-muted-foreground tabular-nums">
                                        Notice {rule.min_notice_minutes}m,{' '}
                                        {rule.instant_enabled
                                            ? 'Instant'
                                            : 'No Instant'}
                                        ,{' '}
                                        {rule.scheduled_enabled
                                            ? 'Scheduled'
                                            : 'No Scheduled'}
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
                                    <AppAlertDialog
                                        title="Delete zone rule?"
                                        description={`Are you sure you want to delete the availability rule for "${rule.service_name ?? 'Service'} — ${rule.zone_name ?? 'Zone'}"? This action cannot be undone.`}
                                        onConfirm={() => {
                                            if (editingId === rule.id) {
                                                cancelEdit();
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
                                                title="Delete"
                                                className="text-destructive hover:bg-destructive/10 hover:text-destructive active:bg-destructive/20"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </AppButton>
                                        }
                                    />
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
