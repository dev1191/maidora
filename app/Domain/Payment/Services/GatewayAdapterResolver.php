<?php

namespace App\Domain\Payment\Services;

use App\Domain\Payment\Contracts\PaymentGatewayAdapter;
use App\Domain\Payment\Drivers\RazorpayGatewayAdapter;
use App\Domain\Payment\Drivers\StripeGatewayAdapter;
use InvalidArgumentException;

class GatewayAdapterResolver
{
    public function resolve(string $provider): PaymentGatewayAdapter
    {
        return match (strtolower(trim($provider))) {
            'stripe' => new StripeGatewayAdapter,
            'razorpay' => new RazorpayGatewayAdapter,
            default => throw new InvalidArgumentException("Unsupported payment gateway [{$provider}]."),
        };
    }
}
