<?php

namespace Database\Seeders;

use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Seed 2 customers for local development and testing.
     */
    public function run(): void
    {
        $password = Hash::make('password');
        $defaultZoneId = ServiceZone::query()->value('id');

        $customers = [
            [
                'email' => 'customer1@maidora.local',
                'name' => 'Aarav Shrestha',
                'phone' => '+919800000201',
            ],
            [
                'email' => 'customer2@maidora.local',
                'name' => 'Priya Adhikari',
                'phone' => '+919800000202',
            ],
        ];

        foreach ($customers as $customerData) {
            $user = User::query()->updateOrCreate(
                ['email' => $customerData['email']],
                [
                    'name' => $customerData['name'],
                    'phone' => $customerData['phone'],
                    'phone_verified_at' => now(),
                    'email_verified_at' => now(),
                    'password' => $password,
                    'status' => UserStatus::Active,
                ],
            );

            CustomerProfile::query()->updateOrCreate(
                ['user_id' => $user->id],
                [
                    'display_name' => $customerData['name'],
                ],
            );

            UserAddress::query()->updateOrCreate(
                [
                    'user_id' => $user->id,
                    'label' => 'Home',
                ],
                [
                    'address_text' => 'Flat 1128, Tower C, Gaur Siddhartham',
                    'latitude' => 28.6304,
                    'longitude' => 77.4197,
                    'zone_id' => $defaultZoneId,
                    'home_preferences' => [
                        'allow_charging' => true,
                        'allow_water' => true,
                        'allow_washroom' => false,
                    ],
                    'is_default' => true,
                ],
            );
        }
    }
}
