<?php

namespace App\Console\Commands;

use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\UserStatus;
use App\Models\User;
use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class CreateAdminUserCommand extends Command
{
    protected $signature = 'maidora:create-admin
        {--name= : Display name for the staff user}
        {--email= : Email address for admin login}
        {--phone= : Optional normalized E.164 phone number}
        {--password= : Password (prompted securely if omitted)}
        {--role=super_admin : Staff role to assign}';

    protected $description = 'Create or promote a staff user for the Maidora admin portal.';

    public function handle(): int
    {
        $this->call(RoleAndPermissionSeeder::class);

        $name = (string) ($this->option('name') ?: $this->ask('Admin full name'));
        $email = strtolower(trim((string) ($this->option('email') ?: $this->ask('Admin email address'))));
        $phone = $this->option('phone') ? trim((string) $this->option('phone')) : null;
        $roleName = (string) $this->option('role');

        if (! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->error('A valid email address is required.');

            return self::FAILURE;
        }

        if (! array_key_exists($roleName, PermissionCatalog::roleMatrix())) {
            $this->error("Unknown role [{$roleName}].");

            return self::FAILURE;
        }

        $password = (string) ($this->option('password') ?: $this->secret('Admin password (min 12 chars recommended)'));

        if ($password === '') {
            $this->error('Password cannot be empty.');

            return self::FAILURE;
        }

        $user = User::query()->updateOrCreate(
            ['email' => $email],
            [
                'name' => $name !== '' ? $name : 'Admin User',
                'phone' => $phone,
                'phone_verified_at' => $phone ? now() : null,
                'email_verified_at' => now(),
                'password' => Hash::make($password),
                'status' => UserStatus::Active,
            ],
        );

        $role = Role::findByName($roleName, 'web');
        $user->syncRoles([$role]);

        $this->info("Staff user [{$user->email}] configured with role [{$roleName}].");

        return self::SUCCESS;
    }
}
