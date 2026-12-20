import { Head, router } from "@inertiajs/react";
import { useMemo, useState } from "react";
import { AppDataTable } from "@/components/app-datatable";
import type { PaginatedResponse } from "@/components/tables/data-table-pagination";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { dashboard, index } from "@/routes/admin";
import { bookings } from "@/routes/admin/customers";
import { getCustomerBookingColumns } from "./partials/customer-booking-columns";
import type { CustomerRow } from "./../../../partials/types";

export default function CustomerBookingsIndex({
    customer,
    bookings,
    filters,
}: {
    customer: CustomerRow;
    bookings: PaginatedResponse<{
        id: number;
        booking_number: string;
        status: string;
        booking_type: string;
        zone_name: string | null;
        customer_name: string;
        customer_phone: string | null;
        total_amount: number;
        currency: string;
        created_at: string | null;
        scheduled_start_at: string | null;
    }>;
    filters: { search: string; status: string; booking_type: string };
}) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [bookingType, setBookingType] = useState(filters.booking_type);
    const [editingBooking, setEditingBooking] = useState<{
        id: number;
        booking_number: string;
    } | null>(null);
    const [deletingBooking, setDeletingBooking] = useState<{
        id: number;
        booking_number: string;
    } | null>(null);

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        router.get(
            bookings(customer.id).url,
            { search, status, booking_type: bookingType },
            { preserveState: true, replace: true },
        );
    }

    const columns = useMemo(
        () =>
            getCustomerBookingColumns({
                onEdit: (booking) => {
                    setEditingBooking({
                        id: booking.id,
                        booking_number: booking.booking_number,
                    });
                },
                onDelete: (booking) => {
                    setDeletingBooking({
                        id: booking.id,
                        booking_number: booking.booking_number,
                    });
                },
            }),
        [],
    );

    return (
        <>
            <Head title={`Bookings - ${customer.display_name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {customer.display_name}'s Bookings
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Bookings for {customer.email ?? "No email"}
                        </p>
                    </div>
                    <Button variant="outline" asChild>
                        <a href="/admin/bookings/export">Export Excel</a>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Booking History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={bookings.data}
                            paginated={bookings}
                            showColumnToggle
                            emptyMessage="No bookings found."
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <Input
                                        placeholder="Search booking #..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="h-9 w-64"
                                    />
                                    <Select
                                        value={status}
                                        onValueChange={setStatus}
                                        options={[
                                            {
                                                value: "",
                                                label: "All statuses",
                                            },
                                            {
                                                value: "pending",
                                                label: "Pending",
                                            },
                                            {
                                                value: "confirmed",
                                                label: "Confirmed",
                                            },
                                            {
                                                value: "assigned",
                                                label: "Assigned",
                                            },
                                            {
                                                value: "in_progress",
                                                label: "In Progress",
                                            },
                                            {
                                                value: "completed",
                                                label: "Completed",
                                            },
                                            {
                                                value: "cancelled",
                                                label: "Cancelled",
                                            },
                                        ]}
                                    />
                                    <Select
                                        value={bookingType}
                                        onValueChange={setBookingType}
                                        options={[
                                            { value: "", label: "All types" },
                                            {
                                                value: "instant",
                                                label: "Instant",
                                            },
                                            {
                                                value: "scheduled",
                                                label: "Scheduled",
                                            },
                                        ]}
                                    />
                                    <Button
                                        type="submit"
                                        size="sm"
                                        variant="secondary"
                                    >
                                        Filter
                                    </Button>
                                </form>
                            }
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

CustomerBookingsIndex.layout = (props) => {
    const customer = props.customer;
    return {
        breadcrumbs: [
            { title: "Dashboard", href: dashboard() },
            { title: "Customers", href: index() },
            { title: `Bookings - ${customer?.display_name}` },
        ],
    };
};
