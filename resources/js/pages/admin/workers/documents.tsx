import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { dashboard } from '@/routes/admin';
import { download, index, review } from '@/routes/admin/worker-documents';
import { show as showWorker } from '@/routes/admin/workers';

type DocumentRow = {
    id: number;
    worker_id: number;
    worker_code: string | null;
    worker_name: string | null;
    document_type_name: string | null;
    original_filename: string | null;
    document_number: string | null;
    expires_at: string | null;
    status: string;
    rejection_reason: string | null;
    reviewed_by: string | null;
    created_at: string | null;
};

export default function WorkerDocumentsIndex({
    documents,
    filters,
}: {
    documents: PaginatedResponse<DocumentRow>;
    filters: { status: string };
}) {
    const [rejectionReasons, setRejectionReasons] = useState<
        Record<number, string>
    >({});

    return (
        <>
            <Head title="Document Review" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Worker Document Verification
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Review private KYC submissions and approve or reject
                            worker verification files.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        {(
                            ['pending', 'approved', 'rejected', 'all'] as const
                        ).map((st) => (
                            <Button
                                key={st}
                                type="button"
                                size="sm"
                                variant={
                                    filters.status === st
                                        ? 'default'
                                        : 'outline'
                                }
                                onClick={() =>
                                    router.get(
                                        `${index().url}?filter[status]=${st}`,
                                        {},
                                        { preserveState: true },
                                    )
                                }
                            >
                                {st}
                            </Button>
                        ))}
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Document Submissions</CardTitle>
                    </CardHeader>
                    <CardContent className="divide-y">
                        {documents.data.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                No document submissions in this queue.
                            </p>
                        ) : (
                            documents.data.map((doc) => (
                                <div
                                    key={doc.id}
                                    className="space-y-3 py-4 text-sm first:pt-0 last:pb-0"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div>
                                            <Link
                                                href={showWorker(doc.worker_id)}
                                                className="font-semibold hover:underline"
                                            >
                                                {doc.worker_name} (
                                                {doc.worker_code})
                                            </Link>
                                            <p className="text-xs text-muted-foreground">
                                                {doc.document_type_name} ·{' '}
                                                {doc.original_filename}
                                            </p>
                                        </div>
                                        <StatusBadge status={doc.status} />
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <a
                                                href={download.url(doc.id)}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                Open File
                                            </a>
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            onClick={() =>
                                                router.patch(
                                                    review.url(doc.id),
                                                    { status: 'approved' },
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            Approve
                                        </Button>
                                        <Input
                                            placeholder="Rejection reason..."
                                            value={
                                                rejectionReasons[doc.id] ?? ''
                                            }
                                            onChange={(e) =>
                                                setRejectionReasons({
                                                    ...rejectionReasons,
                                                    [doc.id]: e.target.value,
                                                })
                                            }
                                            className="h-8 max-w-xs"
                                        />
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="destructive"
                                            onClick={() =>
                                                router.patch(
                                                    review.url(doc.id),
                                                    {
                                                        status: 'rejected',
                                                        rejection_reason:
                                                            rejectionReasons[
                                                                doc.id
                                                            ] ?? '',
                                                    },
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            Reject
                                        </Button>
                                    </div>
                                </div>
                            ))
                        )}
                        <DataTablePagination paginated={documents} />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

WorkerDocumentsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Document Review', href: index() },
    ],
};
