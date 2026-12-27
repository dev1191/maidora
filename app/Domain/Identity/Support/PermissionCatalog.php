<?php

namespace App\Domain\Identity\Support;

use App\Enums\StaffRole;

final class PermissionCatalog
{
    public const string ROLE_SUPER_ADMIN = StaffRole::SuperAdmin->value;

    public const string ROLE_OPERATIONS_MANAGER = StaffRole::OperationsManager->value;

    public const string ROLE_DISPATCHER = StaffRole::Dispatcher->value;

    public const string ROLE_WORKER_VERIFIER = StaffRole::WorkerVerifier->value;

    public const string ROLE_SUPPORT_AGENT = StaffRole::SupportAgent->value;

    public const string ROLE_FINANCE = StaffRole::Finance->value;

    public const string ROLE_CATALOG_MANAGER = StaffRole::CatalogManager->value;

    /**
     * @return list<string>
     */
    public static function allPermissions(): array
    {
        return [
            'admin.access',
            'dashboard.view',
            'dashboard.analytics',
            'workers.view',
            'workers.manage',
            'workers.verify',
            'worker_documents.review',
            'worker_document_types.manage',
            'customers.view',
            'customers.manage',
            'bookings.view',
            'bookings.manage',
            'dispatch.manage',
            'dispatch.override_eligibility',
            'catalog.view',
            'catalog.manage',
            'packs.view',
            'packs.manage',
            'operations.queues',
            'zones.manage',
            'pricing.manage',
            'coupons.view',
            'coupons.manage',
            'referrals.view',
            'referrals.manage',
            'campaigns.view',
            'campaigns.manage',
            'payments.view',
            'refunds.manage',
            'refunds.request',
            'refunds.approve',
            'wallets.manage',
            'compensation.manage',
            'payouts.manage',
            'payouts.prepare',
            'payouts.approve',
            'issues.manage',
            'tickets.view',
            'tickets.claim',
            'tickets.transfer',
            'staff.manage',
            'roles.manage',
            'content.manage',
            'settings.manage',
            'storage.manage',
            'backups.manage',
            'audit_logs.view',
        ];
    }

    /**
     * @return array<string, list<string>>
     */
    public static function roleMatrix(): array
    {
        return [
            StaffRole::SuperAdmin->value => self::allPermissions(),
            StaffRole::OperationsManager->value => [
                'admin.access',
                'dashboard.view',
                'dashboard.analytics',
                'workers.view',
                'workers.manage',
                'workers.verify',
                'worker_documents.review',
                'worker_document_types.manage',
                'customers.view',
                'customers.manage',
                'bookings.view',
                'bookings.manage',
                'dispatch.manage',
                'dispatch.override_eligibility',
                'zones.manage',
                'coupons.view',
                'referrals.view',
                'referrals.manage',
                'campaigns.view',
                'issues.manage',
                'audit_logs.view',
            ],
            StaffRole::Dispatcher->value => [
                'admin.access',
                'dashboard.view',
                'workers.view',
                'bookings.view',
                'bookings.manage',
                'dispatch.manage',
                'dispatch.override_eligibility',
            ],
            StaffRole::WorkerVerifier->value => [
                'admin.access',
                'dashboard.view',
                'workers.view',
                'workers.verify',
                'worker_documents.review',
            ],
            StaffRole::SupportAgent->value => [
                'admin.access',
                'dashboard.view',
                'customers.view',
                'bookings.view',
                'referrals.view',
                'issues.manage',
                'content.manage',
            ],
            StaffRole::Finance->value => [
                'admin.access',
                'dashboard.view',
                'dashboard.analytics',
                'payments.view',
                'coupons.view',
                'referrals.view',
                'refunds.manage',
                'wallets.manage',
                'compensation.manage',
                'payouts.manage',
                'settings.manage',
                'backups.manage',
                'audit_logs.view',
            ],
            StaffRole::CatalogManager->value => [
                'admin.access',
                'dashboard.view',
                'catalog.view',
                'catalog.manage',
                'zones.manage',
                'pricing.manage',
                'coupons.view',
                'coupons.manage',
                'referrals.view',
                'campaigns.view',
                'campaigns.manage',
                'content.manage',
            ],
        ];
    }
}
