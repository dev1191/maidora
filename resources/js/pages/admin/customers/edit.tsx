import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { StatusBadge } from '@/components/admin/status-badge';
import { dashboard } from '@/routes/admin';
import { edit, index } from '@/routes/admin/customers';
import { CustomerAddressesTab } from './partials/customer-addresses-tab';
import { CustomerProfileTab } from './partials/customer-profile-tab';
import type { CustomerEditData } from './partials/types';

type EditTab = 'profile' | 'addresses';

function normalizeTab(tab: string): EditTab {
    return tab === 'addresses' ? 'addresses' : 'profile';
}

export default function CustomersEdit({
    customer,
    tab,
}: {
    customer: CustomerEditData;
    tab: string;
}) {
    const [activeTab, setActiveTab] = useState<EditTab>(normalizeTab(tab));

    useEffect(() => {
        setActiveTab(normalizeTab(tab));
    }, [tab]);

    function selectTab(value: string) {
        const nextTab = normalizeTab(value);
        setActiveTab(nextTab);
        router.get(
            edit.url(customer.id),
            { tab: nextTab },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                only: ['tab'],
            },
        );
    }

    return (
        <>
            <Head title={`Edit ${customer.display_name}`} />

            <div className="mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
                    <div className="grid gap-1">
                        <Link
                            href={index().url}
                            className="inline-flex w-fit items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                        >
                            <ArrowLeft className="size-4" />
                            <span>Customers</span>
                        </Link>
                        <h1 className="text-2xl font-semibold tracking-tight break-words md:text-3xl">
                            {customer.display_name}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Edit profile details and saved service addresses.
                        </p>
                    </div>
                    <StatusBadge status={customer.status} />
                </header>

                {/* Mobile tab bar */}
                <div
                    className={cn(
                        'lg:hidden flex gap-1 border-b border-border pb-4',
                    )}
                >
                    <SectionNavItem
                        value="profile"
                        label="Profile"
                        active={activeTab === 'profile'}
                        onSelect={() => selectTab('profile')}
                        mobile
                    />
                    <SectionNavItem
                        value="addresses"
                        label="Addresses"
                        count={customer.addresses.length}
                        active={activeTab === 'addresses'}
                        onSelect={() => selectTab('addresses')}
                        mobile
                    />
                </div>

                <div className="flex gap-6">
                    {/* Desktop sidebar */}
                    <aside
                        className={cn(
                            'hidden lg:flex lg:flex-col lg:w-72 flex-shrink-0 lg:pr-8 pb-6 space-y-6',
                        )}
                        aria-label="Customer sections"
                    >
                        <div className="space-y-2">
                            <h2 className="text-sm font-semibold text-foreground">
                                {customer.display_name}
                            </h2>
                            <StatusBadge status={customer.status} />
                        </div>
                        <nav className="space-y-0.5">
                            <SectionNavItem
                                value="profile"
                                label="Profile"
                                active={activeTab === 'profile'}
                                onSelect={() => selectTab('profile')}
                            />
                            <SectionNavItem
                                value="addresses"
                                label="Addresses"
                                count={customer.addresses.length}
                                active={activeTab === 'addresses'}
                                onSelect={() => selectTab('addresses')}
                            />
                        </nav>
                    </aside>

                    <main className="flex-1 min-w-0">
                        {activeTab === 'profile' ? (
                            <CustomerProfileTab customer={customer} />
                        ) : (
                            <CustomerAddressesTab customer={customer} />
                        )}
                    </main>
                </div>
            </div>
        </>
    );
}

function SectionNavItem({
    value,
    label,
    count,
    active,
    onSelect,
    mobile,
}: {
    value: EditTab;
    label: string;
    count?: number;
    active: boolean;
    onSelect: () => void;
    mobile?: boolean;
}) {
    return (
        <button
            type="button"
            onClick={onSelect}
            aria-pressed={active}
            className={cn(
                'flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 active:translate-y-px disabled:pointer-events-none disabled:opacity-50',
                mobile ? 'w-full justify-center' : 'w-full justify-between',
                active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-secondary-foreground/80 hover:bg-accent hover:text-secondary-foreground',
            )}
        >
            {label}
            {count !== undefined && (
                <span className="tabular-nums text-muted-foreground">
                    {count}
                </span>
            )}
        </button>
    );
}

CustomersEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Customers', href: index() },
        { title: 'Edit Customer', href: edit(1) },
    ],
};
