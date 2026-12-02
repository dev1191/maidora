import type { InertiaFormProps } from '@inertiajs/react';
import { Plus, Save, X } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppDatePicker } from '@/components/app-date-picker';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { AppUploader } from '@/components/app-uploader';
import InputError from '@/components/input-error';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export type CampaignFormData = {
    name: string;
    code: string;
    description: string;
    channel: 'push' | 'sms' | 'email' | 'in_app';
    status:
        | 'draft'
        | 'scheduled'
        | 'active'
        | 'paused'
        | 'completed'
        | 'cancelled';
    audience_type:
        | 'all_customers'
        | 'new_customers'
        | 'repeat_customers'
        | 'inactive_customers'
        | 'all_workers'
        | 'active_workers'
        | 'inactive_workers'
        | 'all_users';
    coupon_id: string;
    subject: string;
    message: string;
    starts_at: string;
    ends_at: string;
    zone_ids: number[];
    image: File | null;
    remove_image: boolean;
};

export type CampaignCouponOption = {
    id: number;
    code: string;
    name: string;
};

export type CampaignZoneOption = {
    id: number;
    name: string;
};

export type SelectOption = {
    value: string;
    label: string;
};

type Props = {
    form: InertiaFormProps<CampaignFormData>;
    editingId: number | null;
    existingImageUrl: string | null;
    coupons: CampaignCouponOption[];
    zones: CampaignZoneOption[];
    channels: SelectOption[];
    statuses: SelectOption[];
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    onReset: () => void;
};

const AUDIENCE_OPTIONS: SelectOption[] = [
    { value: 'all_customers', label: 'All Customers' },
    { value: 'new_customers', label: 'New Customers' },
    { value: 'repeat_customers', label: 'Repeat Customers' },
    { value: 'inactive_customers', label: 'Inactive Customers' },
    { value: 'all_workers', label: 'All Workers' },
    { value: 'active_workers', label: 'Active Workers' },
    { value: 'inactive_workers', label: 'Inactive Workers' },
    { value: 'all_users', label: 'All Users (Customers & Workers)' },
];

export function CampaignFormPartial({
    form,
    editingId,
    existingImageUrl,
    coupons,
    zones,
    channels,
    statuses,
    onSubmit,
    onReset,
}: Props) {
    const toggleZone = (zoneId: number, checked: boolean) => {
        const current = form.data.zone_ids;
        form.setData(
            'zone_ids',
            checked
                ? Array.from(new Set([...current, zoneId]))
                : current.filter((id) => id !== zoneId),
        );
    };

    return (
        <Card className="lg:col-span-5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle>
                    {editingId !== null ? 'Edit Campaign' : 'Create Campaign'}
                </CardTitle>
                {editingId !== null && (
                    <AppButton
                        type="button"
                        size="sm"
                        variant="ghost"
                        icon={<Plus className="h-4 w-4" />}
                        onClick={onReset}
                    >
                        New
                    </AppButton>
                )}
            </CardHeader>
            <CardContent>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        <AppInput
                            id="campaign-name"
                            label="Name"
                            value={form.data.name}
                            onChange={(e) =>
                                form.setData('name', e.target.value)
                            }
                            placeholder="Monsoon Deep Clean"
                            error={form.errors.name}
                        />
                        <AppInput
                            id="campaign-code"
                            label="Code"
                            value={form.data.code}
                            onChange={(e) =>
                                form.setData(
                                    'code',
                                    e.target.value.toUpperCase(),
                                )
                            }
                            placeholder="MONSOON26"
                            error={form.errors.code}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <AppSelect
                            id="campaign-channel"
                            label="Channel"
                            value={form.data.channel}
                            onValueChange={(value) =>
                                form.setData(
                                    'channel',
                                    value as CampaignFormData['channel'],
                                )
                            }
                            options={channels}
                            error={form.errors.channel}
                        />
                        <AppSelect
                            id="campaign-status"
                            label="Status"
                            value={form.data.status}
                            onValueChange={(value) =>
                                form.setData(
                                    'status',
                                    value as CampaignFormData['status'],
                                )
                            }
                            options={statuses}
                            error={form.errors.status}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <AppSelect
                            id="campaign-audience"
                            label="Audience"
                            value={form.data.audience_type}
                            onValueChange={(value) =>
                                form.setData(
                                    'audience_type',
                                    value as CampaignFormData['audience_type'],
                                )
                            }
                            options={AUDIENCE_OPTIONS}
                            error={form.errors.audience_type}
                        />
                        <AppSelect
                            id="campaign-coupon"
                            label="Linked Coupon"
                            value={form.data.coupon_id || 'none'}
                            onValueChange={(value) =>
                                form.setData(
                                    'coupon_id',
                                    value === 'none' ? '' : value,
                                )
                            }
                            options={[
                                { value: 'none', label: 'None' },
                                ...coupons.map((coupon) => ({
                                    value: String(coupon.id),
                                    label: `${coupon.code} — ${coupon.name}`,
                                })),
                            ]}
                            error={form.errors.coupon_id}
                        />
                    </div>

                    <AppInput
                        id="campaign-subject"
                        label="Subject / Title"
                        value={form.data.subject}
                        onChange={(e) =>
                            form.setData('subject', e.target.value)
                        }
                        placeholder="Optional email or push title"
                        error={form.errors.subject}
                    />

                    <div className="grid gap-2">
                        <Label htmlFor="campaign-message">Message</Label>
                        <textarea
                            id="campaign-message"
                            rows={3}
                            value={form.data.message}
                            onChange={(e) =>
                                form.setData('message', e.target.value)
                            }
                            placeholder="Write the promotional message..."
                            className="w-full rounded-[10px] border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25"
                        />
                        <InputError message={form.errors.message} />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <AppDatePicker
                            id="campaign-starts-at"
                            label="Starts At"
                            withTime
                            clearable
                            placeholder="Optional start"
                            value={form.data.starts_at}
                            onChange={(value) =>
                                form.setData('starts_at', value)
                            }
                            error={form.errors.starts_at}
                        />
                        <AppDatePicker
                            id="campaign-ends-at"
                            label="Ends At"
                            withTime
                            clearable
                            placeholder="Optional end"
                            value={form.data.ends_at}
                            onChange={(value) => form.setData('ends_at', value)}
                            error={form.errors.ends_at}
                        />
                    </div>

                    <AppUploader
                        id="campaign-image"
                        label="Campaign Banner Image"
                        description="PNG, JPG or WEBP · Fixed 1200×600 banner (2:1)"
                        maxSizeMB={4}
                        value={form.data.image}
                        defaultValue={
                            form.data.remove_image ? null : existingImageUrl
                        }
                        onChange={(file) => {
                            form.setData('image', file);
                            if (file) {
                                form.setData('remove_image', false);
                            }
                        }}
                        onRemove={() => {
                            form.setData('image', null);
                            form.setData('remove_image', true);
                        }}
                        error={form.errors.image}
                    />

                    {zones.length > 0 && (
                        <div className="space-y-2 rounded-md border p-3">
                            <Label className="text-xs tracking-wide text-muted-foreground uppercase">
                                Target Zones (none = all zones)
                            </Label>
                            <div className="grid max-h-32 grid-cols-2 gap-2 overflow-y-auto">
                                {zones.map((zone) => (
                                    <label
                                        key={zone.id}
                                        className="flex items-center gap-2 text-sm"
                                    >
                                        <Checkbox
                                            checked={form.data.zone_ids.includes(
                                                zone.id,
                                            )}
                                            onCheckedChange={(checked) =>
                                                toggleZone(
                                                    zone.id,
                                                    checked === true,
                                                )
                                            }
                                        />
                                        <span className="truncate">
                                            {zone.name}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex items-center gap-2">
                        <AppButton
                            type="submit"
                            loading={form.processing}
                            loadingText={
                                editingId !== null
                                    ? 'Updating...'
                                    : 'Creating...'
                            }
                            icon={
                                editingId !== null ? (
                                    <Save className="h-4 w-4" />
                                ) : (
                                    <Plus className="h-4 w-4" />
                                )
                            }
                        >
                            {editingId !== null
                                ? 'Update Campaign'
                                : 'Create Campaign'}
                        </AppButton>
                        {editingId !== null && (
                            <AppButton
                                type="button"
                                variant="outline"
                                icon={<X className="h-4 w-4" />}
                                onClick={onReset}
                            >
                                Cancel
                            </AppButton>
                        )}
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
