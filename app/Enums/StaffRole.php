<?php

namespace App\Enums;

enum StaffRole: string
{
    case SuperAdmin = 'super_admin';
    case OperationsManager = 'operations_manager';
    case Dispatcher = 'dispatcher';
    case WorkerVerifier = 'worker_verifier';
    case SupportAgent = 'support_agent';
    case Finance = 'finance';
    case CatalogManager = 'catalog_manager';

    public function label(): string
    {
        return match ($this) {
            self::SuperAdmin => 'Super Admin',
            self::OperationsManager => 'Operations Manager',
            self::Dispatcher => 'Dispatcher',
            self::WorkerVerifier => 'Worker Verifier',
            self::SupportAgent => 'Support Agent',
            self::Finance => 'Finance',
            self::CatalogManager => 'Catalog Manager',
        };
    }

    /**
     * @return list<string>
     */
    public static function values(): array
    {
        return array_map(
            static fn (self $role): string => $role->value,
            self::cases(),
        );
    }
}
