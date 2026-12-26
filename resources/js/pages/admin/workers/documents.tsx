import { Head, Link, router } from "@inertiajs/react";
import { ExternalLink, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/admin/status-badge";
import { AppButton } from "@/components/app-button";
import {
    AppDataTable,
    type AppDataTableColumnDef,
} from "@/components/app-datatable";
import { AppDialog } from "@/components/app-dialog";
import { AppInput } from "@/components/app-input";
import type { PaginatedResponse } from "@/components/tables/data-table-pagination";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { dashboard } from "@/routes/admin";
import { download, index, review } from "@/routes/admin/worker-documents";
import { show as showWorker } from "@/routes/admin/workers";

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
    const [search, setSearch] = useState("");
    const [rejecting, setRejecting] = useState<DocumentRow | null>(null);
    const [rejectionReason, setRejectionReason] = useState("");

    const pendingCount = documents.data.filter(
        (d) => d.status === "pending",
    ).length;
    const approvedCount = documents.data.filter(
        (d) => d.status === "approved",
    ).length;
    const rejectedCount = documents.data.filter(
        (d) => d.status === "rejected",
    ).length;

    const summary = [
        { label: "Total submissions", value: String(documents.total) },
        { label: "Pending on page", value: String(pendingCount) },
        { label: "Approved on page", value: String(approvedCount) },
        { label: "Rejected on page", value: String(rejectedCount) },
    ];

    const filteredDocuments = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (query === "") {
            return documents.data;
        }

        return documents.data.filter(
            (doc) =>
                (doc.worker_name ?? "").toLowerCase().includes(query) ||
                (doc.worker_code ?? "").toLowerCase().includes(query) ||
                (doc.document_type_name ?? "").toLowerCase().includes(query) ||
                (doc.original_filename ?? "").toLowerCase().includes(query),
        );
    }, [documents.data, search]);

    const columns = useMemo<AppDataTableColumnDef<DocumentRow>[]>(
        () => [
            {
                accessorKey: "worker_name",
                header: "Worker",
                cell: ({ row }) => (
                    <div>
                        <Link
                            href={showWorker(row.original.worker_id)}
                            className="font-medium text-foreground hover:underline"
                        >
                            {row.original.worker_name ?? "Worker"}
                        </Link>
                        <p className="text-xs text-muted-foreground">
                            {row.original.worker_code ?? "—"}
                        </p>
                    </div>
                ),
            },
            {
                accessorKey: "document_type_name",
                header: "Document",
                cell: ({ row }) => (
                    <div>
                        <p className="font-medium text-foreground">
                            {row.original.document_type_name ?? "Document"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {row.original.original_filename ?? "—"}
                        </p>
                    </div>
                ),
            },
            {
                accessorKey: "expires_at",
                header: "Expires",
                cell: ({ row }) => (
                    <span className="text-sm text-muted-foreground tabular-nums">
                        {row.original.expires_at ?? "—"}
                    </span>
                ),
            },
            {
                accessorKey: "status",
                header: "Status",
                cell: ({ row }) => <StatusBadge status={row.original.status} />,
            },
            {
                id: "actions",
                enableSorting: false,
                enableHiding: false,
                header: () => <div className="text-right">Actions</div>,
                cell: ({ row }) => {
                    const doc = row.original;

                    return (
                        <div className="flex justify-end gap-2">
                            <AppButton asChild size="sm" variant="outline">
                                <a
                                    href={download.url(doc.id)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5"
                                >
                                    <ExternalLink className="size-3.5" />
                                    Open
                                </a>
                            </AppButton>
                            <AppButton
                                type="button"
                                size="sm"
                                onClick={() =>
                                    router.patch(
                                        review.url(doc.id),
                                        { status: "approved" },
                                        { preserveScroll: true },
                                    )
                                }
                            >
                                Approve
                            </AppButton>
                            <AppButton
                                type="button"
                                size="sm"
                                variant="destructive"
                                onClick={() => {
                                    setRejecting(doc);
                                    setRejectionReason(
                                        doc.rejection_reason ?? "",
                                    );
                                }}
                            >
                                Reject
                            </AppButton>
                        </div>
                    );
                },
            },
        ],
        [],
    );

    return (
        <>
            <Head title="Document Review" />

            <div className="mx-auto flex w-full max-w-8xl flex-1 flex-col gap-8 p-4 md:p-6">
                <header className="space-y-2 border-b border-border pb-6">
                    <h1 className="min-w-0 text-3xl font-semibold tracking-tight text-foreground [overflow-wrap:break-word]">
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
                    value={filters.status || "all"}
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
                            { value: "pending", label: "Pending" },
                            { value: "approved", label: "Approved" },
                            { value: "rejected", label: "Rejected" },
                            { value: "all", label: "All" },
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
                        ? `${rejecting.document_type_name ?? "Document"} for ${rejecting.worker_name ?? "Worker"}`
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
                                        status: "rejected",
                                        rejection_reason: rejectionReason,
                                    },
                                    {
                                        preserveScroll: true,
                                        onSuccess: () => {
                                            setRejecting(null);
                                            setRejectionReason("");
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
        { title: "Dashboard", href: dashboard() },
        { title: "Document Review", href: index() },
    ],
};
