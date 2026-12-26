import { Head, router, usePage } from '@inertiajs/react';
import { Power } from 'lucide-react';
import { useMemo, useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { index } from '@/routes/admin/referrals';
import { toggle as toggleCode } from '@/routes/admin/referrals/codes';
import {
    createReferralColumns,
    type ReferralItem,
} from './partials/referral-columns';

type ReferralCodeItem = {
    id: number;
    code: string;
    user_name: string;
    user_email: string | null;
    total_referrals: number;
    total_reward_earned: number;
    is_active: boolean;
};

type Props = {
    referralCodes: ReferralCodeItem[];
    referrals: PaginatedResponse<ReferralItem>;
    filters: { search: string; status: string };
    statuses: string[];
};

export default function ReferralsIndex({
    referralCodes,
    referrals,
    filters,
    statuses,
}: Props) {
    const { auth } = usePage().props;
    const permissions = new Set(auth.permissions ?? []);
    const isSuperAdmin = (auth.roles ?? []).includes('super_admin');
    const canManage = isSuperAdmin || permissions.has('referrals.manage');

    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const hasFilters = search !== '' || status !== '';

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const params = new URLSearchParams();
        if (search !== '') params.set('filter[search]', search);
        if (status !== '') params.set('filter[status]', status);
        router.get(
            params.size ? `${index().url}?${params}` : index().url,
            {},
            { preserveState: true, replace: true },
        );
    }

    function resetFilters() {
        setSearch('');
        setStatus('');
        router.get(index().url, {}, { preserveState: true, replace: true });
    }

    const columns = useMemo(
        () => createReferralColumns({ canManage }),
        [canManage],
    );

    return (
        <>
            <Head title="Referrals" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Referrals & Invite Codes
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Track customer referral codes, referred signups, and
                            reward payouts.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Badge variant="secondary">
                            {referrals.total} Referrals
                        </Badge>
                        <Badge variant="outline">
                            {referralCodes.length} Codes
                        </Badge>
                    </div>
                </div>

                <Tabs defaultValue="referrals" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="referrals">Referrals</TabsTrigger>
                        <TabsTrigger value="codes">Referral Codes</TabsTrigger>
                    </TabsList>

                    <TabsContent value="referrals">
                        <Card>
                            <CardHeader>
                                <CardTitle>Referral Activity</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <AppDataTable
                                    columns={columns}
                                    data={referrals.data}
                                    paginated={referrals}
                                    emptyMessage="No referrals found."
                                    showColumnToggle
                                    toolbar={
                                        <form
                                            onSubmit={applyFilters}
                                            className="flex flex-wrap items-center gap-2"
                                        >
                                            <Input
                                                placeholder="Search code, referrer, referred, or booking..."
                                                value={search}
                                                onChange={(e) =>
                                                    setSearch(e.target.value)
                                                }
                                                className="w-72"
                                            />
                                            <AppSelect
                                                containerClassName="w-44"
                                                value={status || 'all'}
                                                onValueChange={(value) =>
                                                    setStatus(
                                                        value === 'all'
                                                            ? ''
                                                            : value,
                                                    )
                                                }
                                                placeholder="All statuses"
                                                options={[
                                                    {
                                                        value: 'all',
                                                        label: 'All statuses',
                                                    },
                                                    ...statuses.map((s) => ({
                                                        value: s,
                                                        label: s,
                                                    })),
                                                ]}
                                            />
                                            <Button
                                                type="submit"
                                                size="sm"
                                                variant="secondary"
                                            >
                                                Filter
                                            </Button>
                                            {hasFilters && (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={resetFilters}
                                                >
                                                    Reset
                                                </Button>
                                            )}
                                        </form>
                                    }
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="codes">
                        <Card>
                            <CardHeader>
                                <CardTitle>Customer Referral Codes</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {referralCodes.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">
                                        No referral codes generated yet.
                                    </p>
                                ) : (
                                    <div className="space-y-3">
                                        {referralCodes.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4"
                                            >
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-mono text-sm font-semibold">
                                                            {item.code}
                                                        </span>
                                                        <StatusBadge
                                                            status={
                                                                item.is_active
                                                                    ? 'active'
                                                                    : 'inactive'
                                                            }
                                                        />
                                                    </div>
                                                    <p className="text-sm text-muted-foreground">
                                                        {item.user_name}
                                                        {item.user_email &&
                                                            ` (${item.user_email})`}
                                                        {' · '}
                                                        {
                                                            item.total_referrals
                                                        }{' '}
                                                        referrals ·{' '}
                                                        {
                                                            item.total_reward_earned
                                                        }{' '}
                                                        earned
                                                    </p>
                                                </div>

                                                {canManage && (
                                                    <AppButton
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        icon={
                                                            <Power className="h-3.5 w-3.5" />
                                                        }
                                                        onClick={() =>
                                                            router.patch(
                                                                toggleCode(
                                                                    item.id,
                                                                ).url,
                                                                {},
                                                                {
                                                                    preserveScroll: true,
                                                                },
                                                            )
                                                        }
                                                    >
                                                        {item.is_active
                                                            ? 'Disable'
                                                            : 'Enable'}
                                                    </AppButton>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </>
    );
}
