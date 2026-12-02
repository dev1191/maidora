<?php

namespace App\Domain\Payment\Services;

use App\Domain\Payment\Contracts\PaymentGatewayAdapter;
use App\Domain\Payment\Drivers\CashGatewayAdapter;
use App\Domain\Payment\Drivers\LocalGatewayAdapter;

class GatewayAdapterResolver
{
    public function resolve(string $provider): PaymentGatewayAdapter
    {
        return match (strtolower(trim($provider))) {
            'cash' => new CashGatewayAdapter,
            'razorpay', 'stripe', 'wallet' => new LocalGatewayAdapter(strtolower(trim($provider))),
            default => new LocalGatewayAdapter(strtolower(trim($provider))),
        };
    }
}
