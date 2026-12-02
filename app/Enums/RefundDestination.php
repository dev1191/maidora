<?php

namespace App\Enums;

enum RefundDestination: string
{
    case OriginalPaymentMethod = 'original_payment_method';
    case CustomerWallet = 'customer_wallet';
}
