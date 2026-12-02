import { Head, router, useForm } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppDatePicker } from '@/components/app-date-picker';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { approve, build, close, store } from '@/routes/admin/payout-periods';

type PeriodRow = {
    id: number;
    code: string;
    name: string;
    zone_name: string;
    period_start_date: string;
    period_end_date: string;
    currency: string;
    status: string;
    total_workers: number;
    total_gross_minor: number;
    total_net_minor: number;
    exception_count: number;
};

export default function AdminPayoutPeriodsIndex({
    periods,
    zones,
}: {
    periods: PaginatedResponse<PeriodRow>;
    zones: { id: number; name: string }[];
}) {
    const form = useForm({
        name: '',
        period_start_date: new Date().toISOString().slice(0, 10),
        period_end_date: new Date().toISOString().slice(0, 10),
        currency: 'NPR',
        zone_id: '',
    });

    const formatMinor = (minor: number, currency: string) =>
        `${currency} ${(minor / 100).toFixed(2)}`;

    return (
        <>
            <Head title="Payout Periods" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="border-b border-border pb-5">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Payout Periods
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Open, calculate (reserve available entries), approve,
                        and close worker payout batches.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Open New Payout Period</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                form.post(store.url(), {
                                    preserveScroll: true,
                                    onSuccess: () => form.reset('name'),
                                });
                            }}
                            className="grid gap-4 sm:grid-cols-5"
                        >
                            <div className="space-y-1.5">
                                <Label htmlFor="name">Period Name</Label>
                                <Input
                                    id="name"
                                    value={form.data.name}
                                    onChange={(e) =>
                                        form.setData('name', e.target.value)
                                    }
                                    placeholder="Week 48 Settlement"
                                    required
                                />
                            </div>
                            <AppDatePicker
                                id="period_start_date"
                                label="Start Date"
                                value={form.data.period_start_date}
                                onChange={(val) =>
                                    form.setData('period_start_date', val)
                                }
                                error={form.errors.period_start_date}
                                required
                            />
                            <AppDatePicker
                                id="period_end_date"
                                label="End Date"
                                value={form.data.period_end_date}
                                onChange={(val) =>
                                    form.setData('period_end_date', val)
                                }
                                error={form.errors.period_end_date}
                                required
                            />
                            <div className="space-y-1.5">
                                <Label htmlFor="currency">Currency</Label>
                                <Input
                                    id="currency"
                                    maxLength={3}
                                    value={form.data.currency}
                                    onChange={(e) =>
                                        form.setData(
                                            'currency',
                                            e.target.value.toUpperCase(),
                                        )
                                    }
                                    required
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="zone_id">Zone Scope</Label>
                                <select
                                    id="zone_id"
                                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                                    value={form.data.zone_id}
                                    onChange={(e) =>
                                        form.setData('zone_id', e.target.value)
                                    }
                                >
                                    <option value="">All Zones</option>
                                    {zones.map((z) => (
                                        <option key={z.id} value={z.id}>
                                            {z.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="sm:col-span-5">
                                <AppButton
                                    type="submit"
                                    disabled={form.processing}
                                >
                                    Open Period
                                </AppButton>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Settlement Batches</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border text-xs text-muted-foreground uppercase">
                                <tr>
                                    <th className="py-2 pr-4">Code</th>
                                    <th className="py-2 pr-4">Name</th>
                                    <th className="py-2 pr-4">Window</th>
                                    <th className="py-2 pr-4">Workers</th>
                                    <th className="py-2 pr-4">Net Total</th>
                                    <th className="py-2 pr-4">Exceptions</th>
                                    <th className="py-2 pr-4">Status</th>
                                    <th className="py-2 text-right">
                                        Workflow
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {periods.data.map((period) => (
                                    <tr key={period.id}>
                                        <td className="py-2.5 pr-4 font-mono text-xs">
                                            {period.code}
                                        </td>
                                        <td className="py-2.5 pr-4 font-medium">
                                            {period.name}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {period.period_start_date} →{' '}
                                            {period.period_end_date}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {period.total_workers}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {formatMinor(
                                                period.total_net_minor,
                                                period.currency,
                                            )}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {period.exception_count}
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            <StatusBadge
                                                status={period.status}
                                            />
                                        </td>
                                        <td className="py-2.5 text-right">
                                            <div className="inline-flex gap-2">
                                                {period.status === 'open' && (
                                                    <AppButton
                                                        size="sm"
                                                        onClick={() =>
                                                            router.post(
                                                                build.url(
                                                                    period.id,
                                                                ),
                                                                {},
                                                                {
                                                                    preserveScroll: true,
                                                                },
                                                            )
                                                        }
                                                    >
                                                        Calculate
                                                    </AppButton>
                                                )}
                                                {period.status ===
                                                    'pending_approval' && (
                                                    <AppButton
                                                        size="sm"
                                                        onClick={() =>
                                                            router.post(
                                                                approve.url(
                                                                    period.id,
                                                                ),
                                                                {},
                                                                {
                                                                    preserveScroll: true,
                                                                },
                                                            )
                                                        }
                                                    >
                                                        Approve & Dispatch
                                                    </AppButton>
                                                )}
                                                {period.status ===
                                                    'approved' && (
                                                    <AppButton
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            router.post(
                                                                close.url(
                                                                    period.id,
                                                                ),
                                                                {},
                                                                {
                                                                    preserveScroll: true,
                                                                },
                                                            )
                                                        }
                                                    >
                                                        Close
                                                    </AppButton>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="mt-4">
                            <DataTablePagination paginated={periods} />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
