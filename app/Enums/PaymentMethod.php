<?php

namespace App\Enums;

enum PaymentMethod: string
{
    case Cash = 'cash';
    case Razorpay = 'razorpay';
    case Stripe = 'stripe';
    case PayPal = 'paypal';
    case Pack = 'pack';
    case Credit = 'credit';
}
