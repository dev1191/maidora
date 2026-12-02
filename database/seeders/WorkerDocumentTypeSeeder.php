<?php

namespace Database\Seeders;

use App\Domain\Worker\Models\WorkerDocumentType;
use Illuminate\Database\Seeder;

class WorkerDocumentTypeSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            [
                'slug' => 'national_id',
                'name' => 'National ID / Citizenship',
                'description' => 'Government-issued identity document (front and back).',
                'is_required' => true,
                'requires_expiry' => false,
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'slug' => 'police_clearance',
                'name' => 'Police Clearance Certificate',
                'description' => 'Recent background verification certificate.',
                'is_required' => true,
                'requires_expiry' => true,
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'slug' => 'training_certificate',
                'name' => 'Cleaning & Hygiene Certificate',
                'description' => 'Optional vocational or Maidora training certificate.',
                'is_required' => false,
                'requires_expiry' => false,
                'is_active' => true,
                'sort_order' => 3,
            ],
        ];

        foreach ($types as $type) {
            WorkerDocumentType::query()->updateOrCreate(
                ['slug' => $type['slug']],
                $type,
            );
        }
    }
}
