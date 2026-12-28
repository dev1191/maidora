import { Head, Link, useForm } from "@inertiajs/react";
import { ArrowLeft, Calendar, Download, MapPin, User } from "lucide-react";
import { StatusBadge } from "@/components/admin/status-badge";
import { AppButton } from "@/components/app-button";
import { AppInput } from "@/components/app-input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cancel, index, invoice } from "@/routes/admin/bookings";

type BookingDetail = {
    id: number;
    booking_number: string;
    booking_type: string;
    status: string;
    payment_status: string;
    duration_minutes: number;
    scheduled_start_at: string | null;
    scheduled_end_at: string | null;
    currency: string;
    subtotal: number;
    addon_total: number;
    discount_total: number;
    tax_total: number;
    total_amount: number;
    pricing_snapshot: Record<string, unknown>;
    address_snapshot: {
        label?: string;
        address_text?: string;
        instructions?: string | null;
    };
    cancellation_reason_code: string | null;
    cancelled_at: string | null;
    customer: { id: number | null; name: string; phone: string | null };
    zone: { name: string | null; code: string | null; timezone: string | null };
    items: Array<{
        id: number;
        item_type: string;
        name: string;
        duration_minutes: number;
        quantity: number;
        total_price: number;
    }>;
    status_history: Array<{
        id: number;
        from_status: string | null;
        to_status: string;
        actor_type: string;
        actor_id: number | null;
        reason_code: string | null;
        created_at: string;
    }>;
    active_assignment: {
        id: number;
        status: string;
        assignment_type: string;
        offer_round: number;
        assigned_at: string | null;
        override_reason: string | null;
        worker: {
            id: number;
            worker_code: string;
            display_name: string;
            rating_average: number;
        } | null;
    } | null;
    execution: {
        arrival_at: string | null;
        start_at: string | null;
        finish_at: string | null;
        arrival_verification_method: string | null;
    } | null;
    created_at: string | null;
};

export default function BookingShow({ booking }: { booking: BookingDetail }) {
    const cancelForm = useForm({
        reason_code: "ops_cancelled",
        note: "",
    });

    const isCancellable = ![
        "completed",
        "cancelled",
        "failed",
        "in_progress",
        "disputed",
    ].includes(booking.status);

    function handleCancel(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        cancelForm.post(cancel.url(booking.id), {
            preserveScroll: true,
        });
    }

    return (
        <>
            <Head title={`Booking #${booking.booking_number}`} />

            <div className="mx-auto flex w-full max-w-8xl flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5">
                        <Link
                            href={index()}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Back to bookings
                        </Link>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                                Booking #{booking.booking_number}
                            </h1>
                            <StatusBadge status={booking.status} />
                            <StatusBadge status={booking.payment_status} />
                            <Badge variant="outline" className="capitalize">
                                {booking.booking_type.replace("_", " ")}
                            </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground tabular-nums">
                            Created {booking.created_at ?? "—"} — Duration{" "}
                            {booking.duration_minutes} mins
                        </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        <div className="text-right">
                            <p className="text-xs text-muted-foreground">
                                Total
                            </p>
                            <p className="text-2xl font-semibold text-foreground tabular-nums">
                                {booking.currency}{" "}
                                {booking.total_amount.toFixed(2)}
                            </p>
                        </div>
                        <AppButton asChild size="sm" variant="outline">
                            <a href={invoice.url(booking.id)}>
                                <Download className="mr-1.5 h-3.5 w-3.5" />
                                Download Invoice
                            </a>
                        </AppButton>
                    </div>
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">
                                    Service Items & Pricing
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="divide-y divide-border">
                                    {booking.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                                        >
                                            <div>
                                                <p className="text-sm font-medium text-foreground">
                                                    {item.name}
                                                </p>
                                                <p className="text-xs text-muted-foreground capitalize tabular-nums">
                                                    {item.item_type} —{" "}
                                                    {item.duration_minutes} mins
                                                    × {item.quantity}
                                                </p>
                                            </div>
                                            <span className="text-sm font-medium text-foreground tabular-nums">
                                                {booking.currency}{" "}
                                                {item.total_price.toFixed(2)}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-1.5 border-t border-border pt-4 text-sm">
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>Subtotal</span>
                                        <span className="tabular-nums">
                                            {booking.currency}{" "}
                                            {booking.subtotal.toFixed(2)}
                                        </span>
                                    </div>
                                    {booking.addon_total > 0 && (
                                        <div className="flex justify-between text-muted-foreground">
                                            <span>Add-ons</span>
                                            <span className="tabular-nums">
                                                {booking.currency}{" "}
                                                {booking.addon_total.toFixed(2)}
                                            </span>
                                        </div>
                                    )}
                                    {booking.discount_total > 0 && (
                                        <div className="flex justify-between text-emerald-600">
                                            <span>Discount</span>
                                            <span className="tabular-nums">
                                                -{booking.currency}{" "}
                                                {booking.discount_total.toFixed(
                                                    2,
                                                )}
                                            </span>
                                        </div>
                                    )}
                                    {Number(
                                        (
                                            booking as {
                                                pricing_snapshot?: {
                                                    platform_fee?: number;
                                                };
                                            }
                                        ).pricing_snapshot?.platform_fee ?? 0,
                                    ) > 0 && (
                                        <div className="flex justify-between text-muted-foreground">
                                            <span>Platform Fee</span>
                                            <span className="tabular-nums">
                                                {booking.currency}{" "}
                                                {Number(
                                                    (
                                                        booking as {
                                                            pricing_snapshot?: {
                                                                platform_fee?: number;
                                                            };
                                                        }
                                                    ).pricing_snapshot
                                                        ?.platform_fee ?? 0,
                                                ).toFixed(2)}
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>
                                            {(
                                                booking as {
                                                    pricing_snapshot?: {
                                                        tax_label?: string;
                                                    };
                                                }
                                            ).pricing_snapshot?.tax_label ??
                                                "Tax"}
                                            {(
                                                booking as {
                                                    pricing_snapshot?: {
                                                        tax_rate?: number;
                                                    };
                                                }
                                            ).pricing_snapshot?.tax_rate != null
                                                ? ` (${(booking as { pricing_snapshot?: { tax_rate?: number } }).pricing_snapshot?.tax_rate}%)`
                                                : ""}
                                            {(
                                                booking as {
                                                    pricing_snapshot?: {
                                                        tax_mode?: string;
                                                    };
                                                }
                                            ).pricing_snapshot?.tax_mode
                                                ? ` · ${(booking as { pricing_snapshot?: { tax_mode?: string } }).pricing_snapshot?.tax_mode}`
                                                : ""}
                                        </span>
                                        <span className="tabular-nums">
                                            {booking.currency}{" "}
                                            {booking.tax_total.toFixed(2)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between border-t border-border pt-2 font-semibold text-foreground">
                                        <span>Total</span>
                                        <span className="tabular-nums">
                                            {booking.currency}{" "}
                                            {booking.total_amount.toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">
                                    Status History
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="divide-y divide-border">
                                {booking.status_history.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">
                                        No status transitions recorded.
                                    </p>
                                ) : (
                                    booking.status_history.map((entry) => (
                                        <div
                                            key={entry.id}
                                            className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                                        >
                                            <div className="flex items-center gap-2">
                                                <StatusBadge
                                                    status={entry.to_status}
                                                />
                                                <span className="text-xs text-muted-foreground">
                                                    by {entry.actor_type}
                                                    {entry.reason_code
                                                        ? ` (${entry.reason_code})`
                                                        : ""}
                                                </span>
                                            </div>
                                            <span className="text-xs text-muted-foreground tabular-nums">
                                                {entry.created_at}
                                            </span>
                                        </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6 lg:col-span-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    Customer & Location
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                                <div>
                                    <p className="font-medium text-foreground">
                                        {booking.customer.name}
                                    </p>
                                    {booking.customer.phone && (
                                        <p className="text-xs text-muted-foreground tabular-nums">
                                            {booking.customer.phone}
                                        </p>
                                    )}
                                </div>
                                <div className="flex items-start gap-2 border-t border-border pt-3">
                                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                                    <div className="space-y-0.5">
                                        <p className="font-medium text-foreground">
                                            {booking.address_snapshot.label ??
                                                booking.zone.name ??
                                                "Service Address"}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {booking.address_snapshot
                                                .address_text ?? "—"}
                                        </p>
                                        {booking.address_snapshot
                                            .instructions && (
                                            <p className="text-xs text-muted-foreground">
                                                Note:{" "}
                                                {
                                                    booking.address_snapshot
                                                        .instructions
                                                }
                                            </p>
                                        )}
                                    </div>
                                </div>
                                {booking.scheduled_start_at && (
                                    <div className="flex items-center gap-2 border-t border-border pt-3 text-xs text-muted-foreground tabular-nums">
                                        <Calendar className="h-4 w-4 shrink-0" />
                                        <span>
                                            Scheduled:{" "}
                                            {booking.scheduled_start_at}
                                        </span>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">
                                    Assigned Worker
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                                {booking.active_assignment?.worker ? (
                                    <>
                                        <p className="font-medium text-foreground">
                                            {
                                                booking.active_assignment.worker
                                                    .display_name
                                            }{" "}
                                            (
                                            {
                                                booking.active_assignment.worker
                                                    .worker_code
                                            }
                                            )
                                        </p>
                                        <p className="text-xs text-muted-foreground tabular-nums">
                                            Rating{" "}
                                            {booking.active_assignment.worker.rating_average.toFixed(
                                                1,
                                            )}{" "}
                                            — Status{" "}
                                            {booking.active_assignment.status}
                                        </p>
                                    </>
                                ) : (
                                    <p className="text-xs text-muted-foreground">
                                        No worker assigned yet.
                                    </p>
                                )}
                            </CardContent>
                        </Card>

                        {isCancellable && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">
                                        Cancel Booking
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <form
                                        onSubmit={handleCancel}
                                        className="space-y-3"
                                    >
                                        <AppInput
                                            label="Reason Code"
                                            value={cancelForm.data.reason_code}
                                            onChange={(e) =>
                                                cancelForm.setData(
                                                    "reason_code",
                                                    e.target.value,
                                                )
                                            }
                                            error={
                                                cancelForm.errors.reason_code
                                            }
                                            required
                                        />
                                        <AppInput
                                            label="Note (optional)"
                                            value={cancelForm.data.note}
                                            onChange={(e) =>
                                                cancelForm.setData(
                                                    "note",
                                                    e.target.value,
                                                )
                                            }
                                            error={cancelForm.errors.note}
                                        />
                                        <AppButton
                                            type="submit"
                                            variant="destructive"
                                            size="sm"
                                            disabled={cancelForm.processing}
                                        >
                                            Cancel Booking
                                        </AppButton>
                                    </form>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
