import { Head, Link, router } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppAvatar } from '@/components/app-avatar';
import { AppButton } from '@/components/app-button';
import { dashboard } from '@/routes/admin';
import { bookings, index, servicepacks, show } from '@/routes/admin/customers';
import { CustomerAccessCard } from './partials/customer-access-card';
import { CustomerAddressesCard } from './partials/customer-addresses-card';
import { CustomerRatingsCard } from './partials/customer-ratings-card';
import type { CustomerDetail } from './partials/customer-types';
import '../../../../css/admin-worker-show.css';

export default function CustomerShow({
    customer,
}: {
    customer: CustomerDetail;
}) {
    const defaultAddress = customer.addresses.find((addr) => addr.is_default);
    const inZoneCount = customer.addresses.filter(
        (addr) => addr.zone_name !== null,
    ).length;
    const initials = customer.display_name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('');

    return (
        <>
            <Head title={`Customer ${customer.display_name}`} />

            <div className="worker-case">
                <header className="case-header">
                    <div className="case-identity">
                        <AppAvatar
                            src={customer.avatar}
                            name={customer.display_name}
                            size="xl"
                            className="case-avatar"
                        />
                        <div>
                            <h1 className="case-title">
                                {customer.display_name}
                            </h1>
                            <p className="case-meta">
                                <span>{customer.phone ?? 'No phone'}</span>
                                {customer.email && (
                                    <>
                                        <span aria-hidden="true">·</span>
                                        <span>{customer.email}</span>
                                    </>
                                )}
                                {defaultAddress?.zone_name && (
                                    <>
                                        <span aria-hidden="true">·</span>
                                        <span>
                                            Zone: {defaultAddress.zone_name}
                                        </span>
                                    </>
                                )}
                            </p>
                            <div className="case-header-actions case-statuses">
                                <StatusBadge status={customer.status} />
                            </div>
                        </div>
                    </div>
                    <div className="case-header-actions">
                        <AppButton
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => router.visit(index().url)}
                        >
                            Back to Customers
                        </AppButton>
                    </div>
                </header>

                <dl className="case-ledger" aria-label="Customer summary">
                    <div className="case-ledger-item">
                        <dt className="case-ledger-label">Account Status</dt>
                        <dd className="case-ledger-value">
                            {customer.status}
                        </dd>
                    </div>
                    <div className="case-ledger-item">
                        <dt className="case-ledger-label">Saved Addresses</dt>
                        <dd className="case-ledger-value">
                            {customer.addresses.length}
                            <span className="case-ledger-unit">
                                {inZoneCount} in zone
                            </span>
                        </dd>
                    </div>
                    <div className="case-ledger-item">
                        <dt className="case-ledger-label">Bookings</dt>
                        <dd className="case-ledger-value">
                            <Link
                                href={bookings(customer.id).url}
                                className="hover:underline"
                            >
                                {customer.bookings_count}
                            </Link>
                        </dd>
                    </div>
                    <div className="case-ledger-item">
                        <dt className="case-ledger-label">Service Packs</dt>
                        <dd className="case-ledger-value">
                            <Link
                                href={servicepacks(customer.id).url}
                                className="hover:underline"
                            >
                                {customer.service_packs_count}
                            </Link>
                        </dd>
                    </div>
                    <div className="case-ledger-item">
                        <dt className="case-ledger-label">Customer Rating</dt>
                        <dd className="case-ledger-value">
                            {customer.rating_count > 0
                                ? customer.rating_average.toFixed(1)
                                : '—'}
                            <span className="case-ledger-unit">
                                {customer.rating_count} reviews
                            </span>
                        </dd>
                    </div>
                </dl>

                <div className="case-grid">
                    <aside className="case-rail">
                        <CustomerAccessCard
                            customerId={customer.id}
                            status={customer.status}
                        />
                    </aside>

                    <div className="case-main">
                        <CustomerAddressesCard addresses={customer.addresses} />
                        <CustomerRatingsCard
                            reviews={customer.reviews}
                            ratingAverage={customer.rating_average}
                            ratingCount={customer.rating_count}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

CustomerShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Customers', href: index() },
        { title: 'Customer Details', href: show(1) },
    ],
};
