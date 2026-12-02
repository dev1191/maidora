<?php

namespace Database\Factories;

use App\Domain\Booking\Models\Booking;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\PaymentStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Booking>
 */
class BookingFactory extends Factory
{
    protected $model = Booking::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'booking_number' => 'BK-'.now()->format('Ymd').'-'.strtoupper(Str::random(6)),
            'customer_id' => User::factory()->phoneOnly(),
            'address_id' => UserAddress::factory(),
            'zone_id' => ServiceZone::factory(),
            'quote_id' => null,
            'booking_type' => BookingType::Instant,
            'scheduled_start_at' => null,
            'scheduled_end_at' => null,
            'duration_minutes' => 60,
            'status' => BookingStatus::Pending,
            'currency' => 'NPR',
            'subtotal' => '500.00',
            'addon_total' => '0.00',
            'discount_total' => '0.00',
            'tax_total' => '0.00',
            'total_amount' => '500.00',
            'pricing_snapshot' => ['policy_version' => 'v1'],
            'address_snapshot' => ['label' => 'Home', 'address_text' => 'Kathmandu'],
            'payment_status' => PaymentStatus::Unpaid,
            'version' => 1,
        ];
    }
}
