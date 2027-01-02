import {
    AlertTriangle,
    BadgeDollarSign,
    Banknote,
    Bell,
    CalendarCheck,
    CalendarClock,
    CreditCard,
    Edit,
    FileCheck2,
    Gift,
    Layers,
    LayoutGrid,
    type LucideIcon,
    MapPin,
    Megaphone,
    Radio,
    RotateCcw,
    Settings,
    ShieldCheck,
    SlidersHorizontal,
    Sparkles,
    TicketPercent,
    UserCheck,
    Users,
    Wallet,
} from 'lucide-react';
import { dashboard } from '@/routes/admin';
import { index as auditLogsIndex } from '@/routes/admin/audit-logs';
import { index as bookingsIndex } from '@/routes/admin/bookings';
import { index as catalogIndex } from '@/routes/admin/catalog';
import { index as compensationPlansAssignmentsIndex } from '@/routes/admin/compensation-plans/assignments';
import { index as campaignsIndex } from '@/routes/admin/campaigns';
import { index as compensationPlansIndex } from '@/routes/admin/compensation-plans';
import { index as contentIndex } from '@/routes/admin/content';
import { index as blogsIndex } from '@/routes/admin/blogs';
import { index as couponsIndex } from '@/routes/admin/coupons';
import { index as customersIndex } from '@/routes/admin/customers';
import { index as dispatchIndex } from '@/routes/admin/dispatch';
import { index as messageTemplatesIndex } from '@/routes/admin/message-templates';
import { index as earningsIndex } from '@/routes/admin/earnings';
import { index as notificationsIndex } from '@/routes/admin/notifications';
import { index as issuesIndex } from '@/routes/admin/issues';
import { index as paymentsIndex } from '@/routes/admin/payments';
import { index as payoutPeriodsIndex } from '@/routes/admin/payout-periods';
import { index as payoutsIndex } from '@/routes/admin/payouts';
import { index as pricingIndex } from '@/routes/admin/pricing';
import { index as referralsIndex } from '@/routes/admin/referrals';
import { index as refundsIndex } from '@/routes/admin/refunds';
import { index as rolesIndex } from '@/routes/admin/roles';
import { edit as settingsEdit } from '@/routes/admin/settings';
import { index as shiftsIndex } from '@/routes/admin/shifts';
import { index as shiftLeavesIndex } from '@/routes/admin/shifts/leaves';
import { index as staffIndex } from '@/routes/admin/staff';
import { index as walletsIndex } from '@/routes/admin/wallets';
import { index as workerDocumentTypesIndex } from '@/routes/admin/worker-document-types';
import { index as workerDocumentsIndex } from '@/routes/admin/worker-documents';
import { index as workersIndex } from '@/routes/admin/workers';
import {
    index as zonesIndex,
    waitlists as waitlistsIndex,
} from '@/routes/admin/zones';
import type { NavItem } from '@/types';

type NavChildConfig = {
    title: string;
    href: NavItem['href'];
    permission: string;
};

type NavEntryConfig =
    | {
          title: string;
          group?: string;
          href: NavItem['href'];
          icon: LucideIcon;
          permission: string;
      }
    | {
          title: string;
          icon: LucideIcon;
          items: NavChildConfig[];
      };

export const ADMIN_NAV_ITEMS: NavEntryConfig[] = [
    {
        title: 'Dashboard',
        icon: LayoutGrid,
        items: [
            {
                title: 'Overview',
                href: dashboard(),
                permission: 'dashboard.view',
            },
            {
                title: 'Analytics',
                href: '/admin/dashboard/analytics',
                permission: 'dashboard.analytics',
            },
            {
                title: 'Finance Report',
                href: '/admin/finance/report',
                permission: 'dashboard.analytics',
            },
        ],
    },
    {
        title: 'Bookings',
        href: bookingsIndex(),
        icon: CalendarCheck,
        permission: 'bookings.view',
    },
    {
        title: 'Schedule',
        href: '/admin/bookings/scheduled',
        icon: CalendarClock,
        permission: 'bookings.view',
    },
    {
        title: 'Live Dispatch',
        href: dispatchIndex(),
        icon: Radio,
        permission: 'dispatch.manage',
    },
    {
        title: 'Workers',
        icon: UserCheck,
        items: [
            {
                title: 'Worker Lists',
                href: workersIndex(),
                permission: 'workers.view',
            },
            {
                title: 'Shifts & Attendance',
                href: shiftsIndex(),
                permission: 'compensation.manage',
            },
            {
                title: 'Leave Requests',
                href: shiftLeavesIndex(),
                permission: 'compensation.manage',
            },
        ],
    },
    {
        title: 'Document Review',
        icon: FileCheck2,
        items: [
            {
                title: 'Verification Queue',
                href: workerDocumentsIndex(),
                permission: 'worker_documents.review',
            },
            {
                title: 'Document Types',
                href: workerDocumentTypesIndex(),
                permission: 'worker_document_types.manage',
            },
        ],
    },
    {
        title: 'Customers',
        icon: Users,
        items: [
            {
                title: 'Customer Lists',
                href: customersIndex(),
                permission: 'customers.view',
            },
            {
                title: 'Customer Wallets',
                href: walletsIndex(),
                permission: 'wallets.manage',
            },
        ],
    },
    {
        title: 'Services',
        href: catalogIndex(),
        icon: Sparkles,
        permission: 'catalog.view',
    },
    {
        title: 'Service Packs',
        href: '/admin/packs',
        icon: Layers,
        permission: 'catalog.view',
    },
    {
        title: 'Pricing & Zone Rules',
        href: pricingIndex(),
        icon: BadgeDollarSign,
        permission: 'pricing.manage',
    },
    {
        title: 'Coupons',
        group: 'Growth & Marketing',
        href: couponsIndex(),
        icon: TicketPercent,
        permission: 'coupons.view',
    },
    {
        title: 'Campaigns',
        group: 'Growth & Marketing',
        href: campaignsIndex(),
        icon: Megaphone,
        permission: 'campaigns.view',
    },
    {
        title: 'Referrals',
        group: 'Growth & Marketing',
        href: referralsIndex(),
        icon: Gift,
        permission: 'referrals.view',
    },
    {
        title: 'Payments',
        group: 'Finance',
        href: paymentsIndex(),
        icon: CreditCard,
        permission: 'payments.view',
    },
    {
        title: 'Refunds',
        group: 'Finance',
        href: refundsIndex(),
        icon: RotateCcw,
        permission: 'refunds.manage',
    },
    {
        title: 'Worker Plans',
        group: 'Finance',
        href: compensationPlansIndex(),
        icon: SlidersHorizontal,
        permission: 'compensation.manage',
    },
    {
        title: 'Worker Assignments',
        group: 'Finance',
        href: compensationPlansAssignmentsIndex(),
        icon: Edit,
        permission: 'compensation.manage',
    },
    {
        title: 'Worker Earnings',
        group: 'Finance',
        href: earningsIndex(),
        icon: Wallet,
        permission: 'compensation.manage',
    },
    {
        title: 'Payout Periods',
        group: 'Finance',
        href: payoutPeriodsIndex(),
        icon: CalendarClock,
        permission: 'payouts.manage',
    },
    {
        title: 'Payouts',
        group: 'Finance',
        href: payoutsIndex(),
        icon: Banknote,
        permission: 'payouts.manage',
    },
    {
        title: 'Service Zones',
        href: zonesIndex(),
        icon: MapPin,
        permission: 'zones.manage',
        items: [
            {
                title: 'Zone List',
                href: zonesIndex(),
                permission: 'zones.manage',
            },
            {
                title: 'Waitlist Signups',
                href: waitlistsIndex(),
                permission: 'zones.manage',
            },
        ],
    },
    {
        title: 'Operations Queues',
        group: 'Support & Operations',
        href: '/admin/operations/queues',
        icon: AlertTriangle,
        permission: 'dashboard.view',
    },
    {
        title: 'Issues & Support',
        group: 'Support & Operations',
        href: issuesIndex(),
        icon: AlertTriangle,
        permission: 'issues.manage',
    },
    {
        title: 'Notifications',
        group: 'Support & Operations',
        href: notificationsIndex(),
        icon: Bell,
        permission: 'dashboard.view',
    },
    {
        title: 'Team & Roles',
        icon: ShieldCheck,
        items: [
            {
                title: 'Team Users',
                href: staffIndex(),
                permission: 'staff.manage',
            },
            {
                title: 'Roles & Permissions',
                href: rolesIndex(),
                permission: 'roles.manage',
            },
        ],
    },
    {
        title: 'Settings',
        group: 'System',
        icon: Settings,
        items: [
            {
                title: 'Content & FAQs',
                href: contentIndex(),
                permission: 'content.manage',
            },
            {
                title: 'Blog Posts',
                href: blogsIndex(),
                permission: 'content.manage',
            },
            {
                title: 'Message Templates',
                href: messageTemplatesIndex(),
                permission: 'settings.manage',
            },
            {
                title: 'Audit Logs',
                href: auditLogsIndex(),
                permission: 'audit_logs.view',
            },
            {
                title: 'Platform Settings',
                href: settingsEdit(),
                permission: 'settings.manage',
            },
            {
                title: 'Backups',
                href: '/admin/backups',
                permission: 'backups.manage',
            },
            {
                title: 'Scheduled Tasks',
                href: '/admin/schedules',
                permission: 'super_admin_only',
            },
        ],
    },
];

export function getAdminNavItems(
    hasPermission: (permission: string) => boolean,
): NavItem[] {
    return ADMIN_NAV_ITEMS.flatMap((entry): NavItem[] => {
        if ('items' in entry) {
            const visibleChildren = entry.items
                .filter((child) => hasPermission(child.permission))
                .map(({ title, href }) => ({ title, href }));

            if (visibleChildren.length === 0) {
                return [];
            }

            return [
                {
                    title: entry.title,
                    ...((entry as { group?: string }).group
                        ? { group: (entry as { group?: string }).group }
                        : {}),
                    href: visibleChildren[0].href,
                    icon: entry.icon,
                    items: visibleChildren,
                },
            ];
        }

        return hasPermission(entry.permission)
            ? [
                  {
                      title: entry.title,
                      ...((entry as { group?: string }).group
                          ? { group: (entry as { group?: string }).group }
                          : {}),
                      href: entry.href,
                      icon: entry.icon,
                  },
              ]
            : [];
    });
}
