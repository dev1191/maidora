import { Head, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { AppDataTable } from '@/components/app-datatable';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { index } from '@/routes/admin/issues';
import { createIssueColumns } from './partials/issue-columns';
import { IssueManageDrawer } from './partials/issue-manage-drawer';
import type { IssueRow } from './partials/issue-types';
import {
    createSupportTicketColumns,
    type SupportTicketRow,
} from './partials/support-ticket-columns';
import { SupportTicketReplyDrawer } from './partials/support-ticket-reply-drawer';

export default function AdminIssuesIndex({
    issues,
    supportTickets = [],
    statusFilter,
    statuses,
    recentRefunds,
    recentPayouts,
}: {
    issues: PaginatedResponse<IssueRow>;
    supportTickets?: SupportTicketRow[];
    statusFilter: string;
    statuses: string[];
    recentRefunds: { id: number; refund_reference: string }[];
    recentPayouts: { id: number; payout_number: string }[];
}) {
    const [activeIssue, setActiveIssue] = useState<IssueRow | null>(null);
    const [activeTicket, setActiveTicket] = useState<SupportTicketRow | null>(
        null,
    );

    const columns = useMemo(
        () => createIssueColumns((issue) => setActiveIssue(issue)),
        [],
    );
    const ticketColumns = useMemo(
        () => createSupportTicketColumns((ticket) => setActiveTicket(ticket)),
        [],
    );

    const syncedIssue = activeIssue
        ? (issues.data.find((i) => i.id === activeIssue.id) ?? activeIssue)
        : null;

    const syncedTicket = activeTicket
        ? (supportTickets.find((t) => t.id === activeTicket.id) ?? activeTicket)
        : null;

    return (
        <>
            <Head title="Issues & Support" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Issues &amp; Support Tickets
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Investigate booking incidents, post public replies
                            or internal staff notes, and link refunds or payout
                            holds.
                        </p>
                    </div>
                </div>

                <Tabs defaultValue="issues" className="w-full space-y-4">
                    <TabsList>
                        <TabsTrigger value="issues">
                            Booking Issues ({issues.total})
                        </TabsTrigger>
                        <TabsTrigger value="tickets">
                            Support Tickets ({supportTickets.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="issues">
                        <Card>
                            <CardHeader>
                                <CardTitle>Incident Queue</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <AppDataTable
                                    columns={columns}
                                    data={issues.data}
                                    paginated={issues}
                                    showColumnToggle
                                    emptyMessage="No booking issues reported."
                                    toolbar={
                                        <AppSelect
                                            containerClassName="w-44"
                                            value={statusFilter}
                                            onValueChange={(value) =>
                                                router.get(
                                                    index.url({
                                                        query: {
                                                            status: value,
                                                        },
                                                    }),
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
                                    }
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="tickets">
                        <Card>
                            <CardHeader>
                                <CardTitle>Support Tickets</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <AppDataTable
                                    columns={ticketColumns}
                                    data={supportTickets}
                                    emptyMessage="No support tickets found."
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>

            <IssueManageDrawer
                issue={syncedIssue}
                statuses={statuses}
                recentRefunds={recentRefunds}
                recentPayouts={recentPayouts}
                onClose={() => setActiveIssue(null)}
            />

            <SupportTicketReplyDrawer
                ticket={syncedTicket}
                onClose={() => setActiveTicket(null)}
            />
        </>
    );
}
