<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class BackfillAppTypeUsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Users with customer profile -> customer app type
        User::query()->whereHas('customerProfile')->update(['app_type' => 'customer']);

        // Users with worker profile -> worker app type
        User::query()->whereHas('workerProfile')->update(['app_type' => 'worker']);

        // Users with both profiles default to customer (worker profile remains intact)
        User::query()
            ->whereHas('customerProfile')
            ->whereHas('workerProfile')
            ->update(['app_type' => 'customer']);
    }
}
