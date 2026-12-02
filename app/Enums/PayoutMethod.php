<?php

namespace App\Enums;

enum PayoutMethod: string
{
    case BankTransfer = 'bank_transfer';
    case MobileWallet = 'mobile_wallet';
    case CashManual = 'cash_manual';
    case ProviderTransfer = 'provider_transfer';
}
