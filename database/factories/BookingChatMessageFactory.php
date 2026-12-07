<?php

namespace Database\Factories;

use App\Domain\Booking\Models\BookingChatMessage;
use App\Domain\Booking\Models\BookingConversation;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<BookingChatMessage>
 */
class BookingChatMessageFactory extends Factory
{
    protected $model = BookingChatMessage::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'booking_conversation_id' => BookingConversation::factory(),
            'sender_id' => User::factory()->phoneOnly(),
            'sender_role' => 'customer',
            'body' => fake()->sentence(),
            'attachments' => null,
        ];
    }
}
