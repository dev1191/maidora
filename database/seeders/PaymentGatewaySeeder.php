<?php

namespace Database\Seeders;

use App\Domain\Payment\Models\PaymentGateway;
use Illuminate\Database\Seeder;

class PaymentGatewaySeeder extends Seeder
{
    public function run(): void
    {
        $gateways = [
            [
                'code' => 'razorpay',
                'name' => 'Razorpay',
                'driver' => 'razorpay',
                'description' => 'Accept UPI, cards, netbanking, and wallets via Razorpay.',
                'is_active' => false,
                'is_test_mode' => true,
                'sort_order' => 1,
                'config' => [
                    'supported_currencies' => ['INR', 'USD'],
                ],
            ],
            [
                'code' => 'stripe',
                'name' => 'Stripe',
                'driver' => 'stripe',
                'description' => 'Accept global credit/debit cards and Apple Pay / Google Pay via Stripe.',
                'is_active' => false,
                'is_test_mode' => true,
                'sort_order' => 2,
                'config' => [
                    'supported_currencies' => ['USD', 'INR', 'NPR', 'EUR', 'GBP'],
                ],
            ],
            [
                'code' => 'paypal',
                'name' => 'PayPal',
                'driver' => 'paypal',
                'description' => 'Accept PayPal and international cards via PayPal Orders v2.',
                'is_active' => false,
                'is_test_mode' => true,
                'sort_order' => 3,
                'config' => [
                    'supported_currencies' => ['USD', 'EUR', 'GBP'],
                ],
            ],
        ];

        foreach ($gateways as $gateway) {
            PaymentGateway::query()->firstOrCreate(
                ['code' => $gateway['code']],
                $gateway,
            );
        }
    }
}
