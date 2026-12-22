<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class UpdateStaffUserAction
{
    /**
     * @param  array{name: string, role: string, status: UserStatus}  $data
     */
    public function execute(User $staff, array $data, User $actor): User
    {
        if ($staff->id === $actor->id && $data['status'] !== UserStatus::Active) {
            throw ValidationException::withMessages([
                'status' => ['You cannot block or deactivate your own active session account.'],
            ]);
        }

        $losingSuperAdmin = $staff->hasRole(PermissionCatalog::ROLE_SUPER_ADMIN)
            && ($data['role'] !== PermissionCatalog::ROLE_SUPER_ADMIN || $data['status'] !== UserStatus::Active);

        if ($losingSuperAdmin) {
            $otherSuperAdminExists = User::query()
                ->role(PermissionCatalog::ROLE_SUPER_ADMIN)
                ->where('status', UserStatus::Active)
                ->where('id', '!=', $staff->id)
                ->exists();

            if (! $otherSuperAdminExists) {
                throw ValidationException::withMessages([
                    'role' => ['At least one active super_admin account must remain.'],
                ]);
            }
        }

        return DB::transaction(function () use ($staff, $data, $actor): User {
            $before = [
                'name' => $staff->name,
                'status' => $staff->status->value,
                'roles' => $staff->getRoleNames()->values()->all(),
            ];

            $staff->forceFill([
                'name' => $data['name'],
                'status' => $data['status'],
            ])->save();

            $staff->syncRoles([$data['role']]);

            activity('staff')
                ->causedBy($actor)
                ->performedOn($staff)
                ->withProperties([
                    'before' => $before,
                    'after' => [
                        'name' => $staff->name,
                        'status' => $staff->status->value,
                        'roles' => [$data['role']],
                    ],
                ])
                ->log('Updated staff account');

            return $staff->refresh();
        });
    }
}
