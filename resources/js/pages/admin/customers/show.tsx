import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import { StatusBadge } from "@/components/admin/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { dashboard } from "@/routes/admin";
import { index, show, status as updateStatus } from "@/routes/admin/customers";

type CustomerDetail = {
    id: number;
    user_id: number;
    display_name: string;
    phone: string | null;
    email: string | null;
    status: string;
    created_at: string | null;
    addresses: Array<{
        id: number;
        label: string;
        address_text: string;
        latitude: number;
        longitude: number;
        zone_name: string | null;
        is_default: boolean;
    }>;
};

export default function CustomerShow({
    customer,
}: {
    customer: CustomerDetail;
}) {
    const [reason, setReason] = useState("");

    const nextStatus = customer.status === "active" ? "blocked" : "active";

    return (
        <>
            <Head title={`Customer ${customer.display_name}`} />
            {customer}
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {customer.display_name}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {customer.phone ?? "No phone"}
                            {customer.email ? ` · ${customer.email}` : ""}
                        </p>
                    </div>
                    <StatusBadge status={customer.status} />
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Account Access Control</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap items-center gap-3">
                        <Input
                            placeholder="Reason for status change..."
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            className="max-w-sm"
                        />
                        <Button
                            type="button"
                            variant={
                                nextStatus === "blocked"
                                    ? "destructive"
                                    : "default"
                            }
                            onClick={() =>
                                router.patch(
                                    updateStatus.url(customer.id),
                                    { status: nextStatus, reason },
                                    { preserveScroll: true },
                                )
                            }
                        >
                            {nextStatus === "blocked"
                                ? "Block Customer"
                                : "Reactivate Customer"}
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Saved Addresses</CardTitle>
                    </CardHeader>
                    <CardContent className="divide-y">
                        {customer.addresses.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                No saved addresses.
                            </p>
                        ) : (
                            customer.addresses.map((addr) => (
                                <div
                                    key={addr.id}
                                    className="flex items-center justify-between py-3 text-sm"
                                >
                                    <div>
                                        <p className="font-medium">
                                            {addr.label}{" "}
                                            {addr.is_default && (
                                                <Badge variant="secondary">
                                                    Default
                                                </Badge>
                                            )}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {addr.address_text} ({addr.latitude}
                                            , {addr.longitude})
                                        </p>
                                    </div>
                                    <Badge variant="outline">
                                        {addr.zone_name ?? "Out of zone"}
                                    </Badge>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

CustomerShow.layout = {
    breadcrumbs: [
        { title: "Dashboard", href: dashboard() },
        { title: "Customers", href: index() },
        { title: "Customer Details", href: show(1) },
    ],
};
