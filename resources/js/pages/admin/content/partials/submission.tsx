import { router } from '@inertiajs/react';
import { Mail, Phone, User } from 'lucide-react';
import { useMemo, useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { update as updateSubmission } from '@/routes/admin/content/submissions';

export type SubmissionItem = {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    subject: string;
    message: string;
    status: string;
    created_at: string;
};

type SubmissionsPartialProps = {
    submissions: SubmissionItem[];
};

const ACTION_STATUSES = ['in_review', 'resolved', 'archived'] as const;

export function SubmissionsPartial({ submissions }: SubmissionsPartialProps) {
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const availableStatuses = useMemo(() => {
        const unique = new Set<string>();
        for (const item of submissions) {
            unique.add(item.status);
        }
        return Array.from(unique);
    }, [submissions]);

    const filteredSubmissions = useMemo(() => {
        if (statusFilter === 'all') {
            return submissions;
        }
        return submissions.filter((item) => item.status === statusFilter);
    }, [submissions, statusFilter]);

    return (
        <Card>
            <CardHeader className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <CardTitle>Contact Submissions</CardTitle>
                    <CardDescription className="tabular-nums">
                        {filteredSubmissions.length} of {submissions.length}{' '}
                        inquiries shown
                    </CardDescription>
                </div>
                {availableStatuses.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                        <AppButton
                            type="button"
                            size="sm"
                            variant={
                                statusFilter === 'all' ? 'default' : 'outline'
                            }
                            onClick={() => setStatusFilter('all')}
                            className="h-8"
                        >
                            All
                        </AppButton>
                        {availableStatuses.map((status) => (
                            <AppButton
                                key={status}
                                type="button"
                                size="sm"
                                variant={
                                    statusFilter === status
                                        ? 'default'
                                        : 'outline'
                                }
                                onClick={() => setStatusFilter(status)}
                                className="h-8 capitalize"
                            >
                                {status.replace(/_/g, ' ')}
                            </AppButton>
                        ))}
                    </div>
                )}
            </CardHeader>
            <CardContent className="divide-y divide-border">
                {filteredSubmissions.length === 0 ? (
                    <div className="py-10 text-center text-sm text-muted-foreground">
                        No contact submissions yet.
                    </div>
                ) : (
                    filteredSubmissions.map((item) => (
                        <div
                            key={item.id}
                            className="flex flex-col justify-between gap-4 py-4 first:pt-2 last:pb-0 lg:flex-row lg:items-start"
                        >
                            <div className="min-w-0 space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-semibold text-foreground">
                                        {item.subject}
                                    </span>
                                    <StatusBadge status={item.status} />
                                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                        {item.created_at}
                                    </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                                    <span className="inline-flex items-center gap-1.5">
                                        <User className="size-3.5" />
                                        {item.name}
                                    </span>
                                    {item.email ? (
                                        <span className="inline-flex items-center gap-1.5">
                                            <Mail className="size-3.5" />
                                            {item.email}
                                        </span>
                                    ) : item.phone ? (
                                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                                            <Phone className="size-3.5" />
                                            {item.phone}
                                        </span>
                                    ) : (
                                        <span>No contact</span>
                                    )}
                                </div>

                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {item.message}
                                </p>
                            </div>

                            <div className="flex shrink-0 flex-wrap gap-1.5">
                                {ACTION_STATUSES.map((status) => (
                                    <AppButton
                                        key={status}
                                        type="button"
                                        size="sm"
                                        variant={
                                            item.status === status
                                                ? 'secondary'
                                                : 'outline'
                                        }
                                        disabled={item.status === status}
                                        onClick={() =>
                                            router.patch(
                                                updateSubmission.url(item.id),
                                                { status },
                                                { preserveScroll: true },
                                            )
                                        }
                                        className="h-8 capitalize"
                                    >
                                        {status.replace(/_/g, ' ')}
                                    </AppButton>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}
