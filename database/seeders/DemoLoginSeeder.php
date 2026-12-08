<?php

namespace Database\Seeders;

use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\StaffRole;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use LogicException;

class DemoLoginSeeder extends Seeder
{
    public function run(): void
    {
        if (! config('app.is_demo')) {
            return;
        }

        $configuredAccounts = config('app.demo_login.accounts', []);

        if (! is_array($configuredAccounts)) {
            throw new LogicException('Demo login accounts must be configured as a role-keyed array.');
        }

        $allowedRoles = array_values(array_diff(
            array_keys(PermissionCatalog::roleMatrix()),
            [PermissionCatalog::ROLE_SUPER_ADMIN],
        ));
        $demoAccounts = [];

        foreach ($configuredAccounts as $role => $credentials) {
            if (! is_string($role) || ! in_array($role, $allowedRoles, true)) {
                throw new LogicException('Only non-super-admin staff roles can have demo login accounts.');
            }

            if (! is_array($credentials)) {
                throw new LogicException("Demo login credentials for role [{$role}] must be an array.");
            }

            $email = Str::lower(trim((string) ($credentials['email'] ?? '')));
            $password = (string) ($credentials['password'] ?? '');

            if ($email === '' && trim($password) === '') {
                continue;
            }

            if ($email === '' || trim($password) === '' || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
                $environmentPrefix = 'DEMO_LOGIN_'.Str::upper($role);

                throw new LogicException("Configure a valid {$environmentPrefix}_EMAIL and non-empty {$environmentPrefix}_PASSWORD.");
            }

            $demoAccounts[$role] = [
                'email' => $email,
                'password' => $password,
            ];
        }

        DB::transaction(function () use ($demoAccounts): void {
            foreach ($demoAccounts as $role => $credentials) {
                $user = User::query()
                    ->whereRaw('LOWER(email) = ?', [$credentials['email']])
                    ->first();

                if ($user?->hasRole(PermissionCatalog::ROLE_SUPER_ADMIN)) {
                    throw new LogicException('The demo login account cannot use the super_admin role.');
                }

                if ($user !== null && ! $user->hasRole($role)) {
                    throw new LogicException("The configured demo login email is already assigned to a different role than [{$role}].");
                }

                $user ??= new User;
                $user->fill([
                    'name' => 'Maidora Demo '.StaffRole::from($role)->label(),
                    'email' => $credentials['email'],
                    'email_verified_at' => now(),
                    'password' => Hash::make($credentials['password']),
                    'status' => UserStatus::Active,
                ]);
                $user->save();
                $user->syncRoles([$role]);
            }
        });
    }
}
