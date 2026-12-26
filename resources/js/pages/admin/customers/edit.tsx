import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppAvatar } from '@/components/app-avatar';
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
                            className="inline-flex w-fit items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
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
                        'flex gap-1 border-b border-border pb-4 lg:hidden',
                    )}
                >
                    <SectionNavItem
                        label="Profile"
                        active={activeTab === 'profile'}
                        onSelect={() => selectTab('profile')}
                        mobile
                    />
                    <SectionNavItem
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
                            'hidden flex-shrink-0 space-y-6 pb-6 lg:flex lg:w-72 lg:flex-col lg:pr-8',
                        )}
                        aria-label="Customer sections"
                    >
                        <div className="flex items-center gap-3">
                            <AppAvatar
                                src={
                                    (customer as { avatar?: string | null })
                                        .avatar
                                }
                                name={customer.display_name}
                                size="lg"
                            />
                            <div className="min-w-0 space-y-1">
                                <h2 className="truncate text-sm font-semibold text-foreground">
                                    {customer.display_name}
                                </h2>
                                <StatusBadge status={customer.status} />
                            </div>
                        </div>
                        <nav className="space-y-0.5">
                            <SectionNavItem
                                label="Profile"
                                active={activeTab === 'profile'}
                                onSelect={() => selectTab('profile')}
                            />
                            <SectionNavItem
                                label="Addresses"
                                count={customer.addresses.length}
                                active={activeTab === 'addresses'}
                                onSelect={() => selectTab('addresses')}
                            />
                        </nav>
                    </aside>

                    <main className="min-w-0 flex-1">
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
    label,
    count,
    active,
    onSelect,
    mobile,
}: {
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
                'flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:translate-y-px disabled:pointer-events-none disabled:opacity-50',
                mobile ? 'w-full justify-center' : 'w-full justify-between',
                active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-secondary-foreground/80 hover:bg-accent hover:text-secondary-foreground',
            )}
        >
            {label}
            {count !== undefined && (
                <span className="text-muted-foreground tabular-nums">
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
