import {
    AlertTriangle,
    BadgeDollarSign,
    CalendarCheck,
    FileCheck2,
    FileText,
    Gift,
    History,
    Layers,
    LayoutGrid,
    type LucideIcon,
    Mail,
    MapPin,
    Megaphone,
    Radio,
    Settings,
    ShieldCheck,
    TicketPercent,
    UserCheck,
    Users,
} from 'lucide-react';
import { dashboard } from '@/routes/admin';
import { index as auditLogsIndex } from '@/routes/admin/audit-logs';
import { index as bookingsIndex } from '@/routes/admin/bookings';
import { index as campaignsIndex } from '@/routes/admin/campaigns';
import { index as catalogIndex } from '@/routes/admin/catalog';
import { index as compensationPlansIndex } from '@/routes/admin/compensation-plans';
import { index as contentIndex } from '@/routes/admin/content';
import { index as couponsIndex } from '@/routes/admin/coupons';
import { index as customersIndex } from '@/routes/admin/customers';
import { index as dispatchIndex } from '@/routes/admin/dispatch';
import { index as notificationTemplatesIndex } from '@/routes/admin/notification-templates';
import { index as earningsIndex } from '@/routes/admin/earnings';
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
import { index as staffIndex } from '@/routes/admin/staff';
import { index as walletsIndex } from '@/routes/admin/wallets';
import { index as workerDocumentTypesIndex } from '@/routes/admin/worker-document-types';
import { index as workerDocumentsIndex } from '@/routes/admin/worker-documents';
import { index as workersIndex } from '@/routes/admin/workers';
import { index as zonesIndex } from '@/routes/admin/zones';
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
        href: dashboard(),
        icon: LayoutGrid,
        permission: 'dashboard.view',
    },
    {
        title: 'Bookings',
        href: bookingsIndex(),
        icon: CalendarCheck,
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
        title: 'Service Catalog',
        href: catalogIndex(),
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
        title: 'Growth & Marketing',
        group: 'Growth & Marketing',
        icon: Megaphone,
        items: [
            {
                title: 'Coupons',
                href: couponsIndex(),
                permission: 'coupons.view',
            },
            {
                title: 'Campaigns',
                href: campaignsIndex(),
                permission: 'campaigns.view',
            },
            {
                title: 'Referrals',
                href: referralsIndex(),
                permission: 'referrals.view',
            },
        ],
    },
    {
        title: 'Finance',
        group: 'Finance',
        icon: BadgeDollarSign,
        items: [
            {
                title: 'Payments',
                href: paymentsIndex(),
                permission: 'payments.view',
            },
            {
                title: 'Refunds',
                href: refundsIndex(),
                permission: 'refunds.manage',
            },
            {
                title: 'Compensation Plans',
                href: compensationPlansIndex(),
                permission: 'compensation.manage',
            },
            {
                title: 'Worker Earnings',
                href: earningsIndex(),
                permission: 'compensation.manage',
            },
            {
                title: 'Payout Periods',
                href: payoutPeriodsIndex(),
                permission: 'payouts.manage',
            },
            {
                title: 'Payouts',
                href: payoutsIndex(),
                permission: 'payouts.manage',
            },
        ],
    },
    {
        title: 'Service Zones',
        href: zonesIndex(),
        icon: MapPin,
        permission: 'zones.manage',
    },
    {
        title: 'Issues & Support',
        href: issuesIndex(),
        icon: AlertTriangle,
        permission: 'issues.manage',
    },
    {
        title: 'Staff & Roles',
        icon: ShieldCheck,
        items: [
            {
                title: 'Staff Users',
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
        title: 'System & Settings',
        group: 'System',
        icon: Settings,
        items: [
            {
                title: 'Content & FAQs',
                href: contentIndex(),
                permission: 'content.manage',
            },
            {
                title: 'Notification Templates',
                href: notificationTemplatesIndex(),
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
                    ...(entry as { group?: string }).group
                        ? { group: (entry as { group?: string }).group }
                        : {},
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
                      href: entry.href,
                      icon: entry.icon,
                  },
              ]
            : [];
    });
}
