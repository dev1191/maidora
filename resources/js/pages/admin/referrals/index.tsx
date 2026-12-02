import { Head, router, usePage } from '@inertiajs/react';
import { Award, Power } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { reward as markRewarded } from '@/routes/admin/referrals';
import { toggle as toggleCode } from '@/routes/admin/referrals/codes';

type ReferralCodeItem = {
    id: number;
    code: string;
    user_name: string;
    user_email: string | null;
    total_referrals: number;
    total_reward_earned: number;
    is_active: boolean;
};

type ReferralItem = {
    id: number;
    code: string;
    referrer_name: string;
    referrer_email: string | null;
    referred_name: string;
    referred_email: string | null;
    booking_number: string | null;
    status: string;
    referrer_reward_amount: number;
    referred_reward_amount: number;
    qualified_at: string | null;
    rewarded_at: string | null;
};

type Props = {
    referralCodes: ReferralCodeItem[];
    referrals: ReferralItem[];
};

export default function ReferralsIndex({ referralCodes, referrals }: Props) {
    const { auth } = usePage().props;
    const permissions = new Set(auth.permissions ?? []);
    const isSuperAdmin = (auth.roles ?? []).includes('super_admin');
    const canManage = isSuperAdmin || permissions.has('referrals.manage');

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
                            {referrals.length} Referrals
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
                                {referrals.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">
                                        No referrals recorded yet.
                                    </p>
                                ) : (
                                    <div className="space-y-3">
                                        {referrals.map((referral) => (
                                            <div
                                                key={referral.id}
                                                className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4"
                                            >
                                                <div className="space-y-1">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="font-mono text-sm font-semibold">
                                                            {referral.code}
                                                        </span>
                                                        <StatusBadge
                                                            status={
                                                                referral.status
                                                            }
                                                        />
                                                        {referral.booking_number && (
                                                            <Badge variant="outline">
                                                                Booking{' '}
                                                                {
                                                                    referral.booking_number
                                                                }
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-muted-foreground">
                                                        Referrer:{' '}
                                                        <span className="font-medium text-foreground">
                                                            {
                                                                referral.referrer_name
                                                            }
                                                        </span>{' '}
                                                        → Referred:{' '}
                                                        <span className="font-medium text-foreground">
                                                            {
                                                                referral.referred_name
                                                            }
                                                        </span>
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        Referrer reward:{' '}
                                                        {
                                                            referral.referrer_reward_amount
                                                        }{' '}
                                                        · Referred reward:{' '}
                                                        {
                                                            referral.referred_reward_amount
                                                        }
                                                    </p>
                                                </div>

                                                {canManage &&
                                                    referral.status !==
                                                        'rewarded' && (
                                                        <AppButton
                                                            type="button"
                                                            size="sm"
                                                            variant="outline"
                                                            icon={
                                                                <Award className="h-3.5 w-3.5" />
                                                            }
                                                            onClick={() =>
                                                                router.post(
                                                                    markRewarded(
                                                                        referral.id,
                                                                    ).url,
                                                                    {},
                                                                    {
                                                                        preserveScroll: true,
                                                                    },
                                                                )
                                                            }
                                                        >
                                                            Mark Rewarded
                                                        </AppButton>
                                                    )}
                                            </div>
                                        ))}
                                    </div>
                                )}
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
