<?php

namespace Database\Factories;

use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<WorkerProfile>
 */
class WorkerProfileFactory extends Factory
{
    protected $model = WorkerProfile::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory()->phoneOnly(),
            'worker_code' => 'WRK-'.strtoupper(Str::random(6)),
            'display_name' => fake()->name(),
            'approval_status' => WorkerApprovalStatus::Pending,
            'availability_status' => WorkerAvailabilityStatus::Offline,
            'rating_average' => 0,
            'rating_count' => 0,
            'home_zone_id' => null,
            'last_online_at' => null,
            'approved_at' => null,
        ];
    }

    public function approved(): static
    {
        return $this->state(fn (array $attributes): array => [
            'approval_status' => WorkerApprovalStatus::Approved,
            'approved_at' => now(),
        ]);
    }
}
