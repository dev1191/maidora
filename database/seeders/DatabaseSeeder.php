<?php

namespace Database\Seeders;

use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            RoleAndPermissionSeeder::class,
            WorldSeeder::class,
            WorkerDocumentTypeSeeder::class,
            ServiceZoneSeeder::class,
            CatalogSeeder::class,
            ZonePricingSeeder::class,
            ServicePackSeeder::class,
            CouponSeeder::class,
            ReferralAndCampaignSeeder::class,
            InitialContentSeeder::class,
            PaymentGatewaySeeder::class,
            NotificationTemplateSeeder::class,
            DemoLoginSeeder::class,
            SettingsSeeder::class,
        ]);

        if (app()->environment(['local', 'testing'])) {
            $admin = User::query()->updateOrCreate(
                ['email' => 'admin@maidora.local'],
                [
                    'name' => 'Maidora Super Admin',
                    'phone' => '+9779800000001',
                    'phone_verified_at' => now(),
                    'email_verified_at' => now(),
                    'password' => Hash::make('password'),
                    'status' => UserStatus::Active,
                ],
            );

            $admin->syncRoles([PermissionCatalog::ROLE_SUPER_ADMIN]);

            $this->call(UserSeeder::class);
            $this->call(WorkerSeeder::class);
            $this->call(WorkerCompensationPlanSeeder::class);
            $this->call(WorkerShiftSeeder::class);
        }

        $this->call(BlogSeeder::class);
    }
}
