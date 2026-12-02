import { Head, useForm } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes/admin';
import { cancel, index, show } from '@/routes/admin/bookings';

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
        reason_code: 'ops_cancelled',
        note: '',
    });

    const isCancellable = ![
        'completed',
        'cancelled',
        'failed',
        'in_progress',
        'disputed',
    ].includes(booking.status);

    function submitCancel(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        cancelForm.post(cancel.url(booking.id), { preserveScroll: true });
    }

    return (
        <>
            <Head title={`Booking ${booking.booking_number}`} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {booking.booking_number}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {booking.customer.name} ({booking.customer.phone}) ·{' '}
                            {booking.zone.name} ({booking.booking_type})
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <StatusBadge status={booking.status} />
                        <StatusBadge status={booking.payment_status} />
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Service & Pricing Snapshot</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                            <div className="divide-y">
                                {booking.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between py-2"
                                    >
                                        <div>
                                            <span className="font-medium">
                                                {item.name}
                                            </span>{' '}
                                            <Badge variant="outline">
                                                {item.item_type}
                                            </Badge>
                                        </div>
                                        <span>
                                            {booking.currency}{' '}
                                            {item.total_price}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-1 border-t pt-3">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">
                                        Duration
                                    </span>
                                    <span>{booking.duration_minutes} mins</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">
                                        Tax
                                    </span>
                                    <span>
                                        {booking.currency} {booking.tax_total}
                                    </span>
                                </div>
                                <div className="flex justify-between text-base font-bold">
                                    <span>Total</span>
                                    <span>
                                        {booking.currency}{' '}
                                        {booking.total_amount}
                                    </span>
                                </div>
                            </div>

                            <div className="border-t pt-3">
                                <p className="font-medium">Address Snapshot</p>
                                <p className="text-xs text-muted-foreground">
                                    {booking.address_snapshot.label} —{' '}
                                    {booking.address_snapshot.address_text}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Status Timeline</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="divide-y text-sm">
                                {booking.status_history.map((entry) => (
                                    <div
                                        key={entry.id}
                                        className="flex items-center justify-between py-2.5"
                                    >
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <StatusBadge
                                                    status={entry.to_status}
                                                />
                                                <span className="text-xs text-muted-foreground">
                                                    by {entry.actor_type}
                                                </span>
                                            </div>
                                            {entry.reason_code && (
                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    Reason: {entry.reason_code}
                                                </p>
                                            )}
                                        </div>
                                        <span className="text-xs text-muted-foreground">
                                            {entry.created_at}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {isCancellable && (
                                <form
                                    onSubmit={submitCancel}
                                    className="space-y-3 border-t pt-4"
                                >
                                    <h3 className="text-sm font-semibold">
                                        Admin Cancel Booking
                                    </h3>
                                    <div className="grid gap-1.5">
                                        <Label>Reason Code</Label>
                                        <Input
                                            value={cancelForm.data.reason_code}
                                            onChange={(e) =>
                                                cancelForm.setData(
                                                    'reason_code',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                        />
                                        <InputError
                                            message={
                                                cancelForm.errors.reason_code
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Note (optional)</Label>
                                        <Input
                                            value={cancelForm.data.note}
                                            onChange={(e) =>
                                                cancelForm.setData(
                                                    'note',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                    <Button
                                        type="submit"
                                        variant="destructive"
                                        size="sm"
                                        disabled={cancelForm.processing}
                                    >
                                        Cancel Booking
                                    </Button>
                                </form>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {(booking.active_assignment || booking.execution) && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Dispatch &amp; Service Execution
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2">
                            {booking.active_assignment && (
                                <div className="space-y-1 text-sm">
                                    <p className="font-medium">
                                        Assignment (
                                        {
                                            booking.active_assignment
                                                .assignment_type
                                        }
                                        )
                                    </p>
                                    <p className="text-muted-foreground">
                                        Worker:{' '}
                                        {booking.active_assignment.worker
                                            ? `${booking.active_assignment.worker.display_name} (${booking.active_assignment.worker.worker_code})`
                                            : 'Unassigned'}
                                    </p>
                                    <p className="text-muted-foreground">
                                        Status:{' '}
                                        {booking.active_assignment.status}
                                    </p>
                                    {booking.active_assignment
                                        .override_reason && (
                                        <p className="text-xs text-muted-foreground">
                                            Override Reason:{' '}
                                            {
                                                booking.active_assignment
                                                    .override_reason
                                            }
                                        </p>
                                    )}
                                </div>
                            )}

                            {booking.execution && (
                                <div className="space-y-1 text-sm">
                                    <p className="font-medium">
                                        Execution Timestamps
                                    </p>
                                    <p className="text-muted-foreground">
                                        Arrived:{' '}
                                        {booking.execution.arrival_at ??
                                            'Pending'}
                                    </p>
                                    <p className="text-muted-foreground">
                                        Started:{' '}
                                        {booking.execution.start_at ??
                                            'Pending'}
                                    </p>
                                    <p className="text-muted-foreground">
                                        Finished:{' '}
                                        {booking.execution.finish_at ??
                                            'Pending'}
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

BookingShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Bookings', href: index() },
        { title: 'Booking Detail', href: show(1) },
    ],
};
