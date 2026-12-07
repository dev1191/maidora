<?php

namespace Database\Factories;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingConversation;
use App\Domain\Worker\Models\WorkerProfile;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<BookingConversation>
 */
class BookingConversationFactory extends Factory
{
    protected $model = BookingConversation::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'booking_id' => Booking::factory(),
            'customer_id' => User::factory()->phoneOnly(),
            'worker_id' => WorkerProfile::factory(),
        ];
    }
}
