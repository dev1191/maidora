import { Head, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppDialog } from '@/components/app-dialog';
import { AppInput } from '@/components/app-input';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dashboard } from '@/routes/admin';
import { index, review } from '@/routes/admin/worker-documents';
import {
    createWorkerDocumentColumns,
    type DocumentRow,
} from './partials/worker-document-columns';

export default function WorkerDocumentsIndex({
    documents,
    filters,
}: {
    documents: PaginatedResponse<DocumentRow>;
    filters: { status: string };
}) {
    const [search, setSearch] = useState('');
    const [rejecting, setRejecting] = useState<DocumentRow | null>(null);
    const [rejectionReason, setRejectionReason] = useState('');

    const pendingCount = documents.data.filter(
        (d) => d.status === 'pending',
    ).length;
    const approvedCount = documents.data.filter(
        (d) => d.status === 'approved',
    ).length;
    const rejectedCount = documents.data.filter(
        (d) => d.status === 'rejected',
    ).length;

    const summary = [
        { label: 'Total submissions', value: String(documents.total) },
        { label: 'Pending on page', value: String(pendingCount) },
        { label: 'Approved on page', value: String(approvedCount) },
        { label: 'Rejected on page', value: String(rejectedCount) },
    ];

    const filteredDocuments = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (query === '') {
            return documents.data;
        }

        return documents.data.filter(
            (doc) =>
                (doc.worker_name ?? '').toLowerCase().includes(query) ||
                (doc.worker_code ?? '').toLowerCase().includes(query) ||
                (doc.document_type_name ?? '').toLowerCase().includes(query) ||
                (doc.original_filename ?? '').toLowerCase().includes(query),
        );
    }, [documents.data, search]);

    const columns = useMemo(
        () =>
            createWorkerDocumentColumns({
                onReject: (doc) => {
                    setRejecting(doc);
                    setRejectionReason(doc.rejection_reason ?? '');
                },
            }),
        [],
    );

    return (
        <>
            <Head title="Document Review" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-8 p-4 md:p-6">
                <header className="space-y-2 border-b border-border pb-6">
                    <h1 className="min-w-0 text-3xl font-semibold tracking-tight [overflow-wrap:break-word] text-foreground">
                        Worker document verification
                    </h1>
                    <p className="max-w-2xl text-sm text-muted-foreground">
                        Review private KYC submissions and approve or reject
                        worker verification files.
                    </p>
                </header>

                <dl className="grid grid-cols-2 divide-y divide-border border-b border-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                    {summary.map((item) => (
                        <div
                            key={item.label}
                            className="flex flex-col gap-1 py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0"
                        >
                            <dt className="text-xs text-muted-foreground">
                                {item.label}
                            </dt>
                            <dd className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>

                <Tabs
                    value={filters.status || 'all'}
                    onValueChange={(st) =>
                        router.get(
                            `${index().url}?filter[status]=${st}`,
                            {},
                            { preserveState: true },
                        )
                    }
                >
                    <TabsList className="inline-flex h-auto items-center gap-1 rounded-xl border border-border bg-muted/50 p-1">
                        {[
                            { value: 'pending', label: 'Pending' },
                            { value: 'approved', label: 'Approved' },
                            { value: 'rejected', label: 'Rejected' },
                            { value: 'all', label: 'All' },
                        ].map((tab) => (
                            <TabsTrigger
                                key={tab.value}
                                value={tab.value}
                                className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
                            >
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">
                            Document submissions
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={filteredDocuments}
                            paginated={documents}
                            emptyMessage="No document submissions in this queue."
                            toolbar={
                                <div className="relative w-full min-w-[240px] sm:w-80">
                                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <AppInput
                                        placeholder="Search worker, code, or document..."
                                        className="pl-9"
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                    />
                                </div>
                            }
                        />
                    </CardContent>
                </Card>
            </div>

            <AppDialog
                open={rejecting !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setRejecting(null);
                    }
                }}
                title="Reject document"
                description={
                    rejecting
                        ? `${rejecting.document_type_name ?? 'Document'} for ${rejecting.worker_name ?? 'Worker'}`
                        : undefined
                }
                footer={
                    <>
                        <AppButton
                            type="button"
                            variant="outline"
                            onClick={() => setRejecting(null)}
                        >
                            Cancel
                        </AppButton>
                        <AppButton
                            type="button"
                            variant="destructive"
                            onClick={() => {
                                if (!rejecting) {
                                    return;
                                }
                                router.patch(
                                    review.url(rejecting.id),
                                    {
                                        status: 'rejected',
                                        rejection_reason: rejectionReason,
                                    },
                                    {
                                        preserveScroll: true,
                                        onSuccess: () => {
                                            setRejecting(null);
                                            setRejectionReason('');
                                        },
                                    },
                                );
                            }}
                        >
                            Confirm reject
                        </AppButton>
                    </>
                }
            >
                <AppInput
                    label="Rejection reason"
                    placeholder="Enter reason for rejection..."
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                />
            </AppDialog>
        </>
    );
}

WorkerDocumentsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Document Review', href: index() },
    ],
};
