<?php

namespace App\Enums;

enum PaymentMethod: string
{
    case Cash = 'cash';
    case Wallet = 'wallet';
    case Razorpay = 'razorpay';
    case Stripe = 'stripe';
}
