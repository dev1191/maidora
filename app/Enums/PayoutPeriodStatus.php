<?php

namespace App\Enums;

enum PayoutPeriodStatus: string
{
    case Open = 'open';
    case Calculating = 'calculating';
    case PendingApproval = 'pending_approval';
    case Approved = 'approved';
    case Processing = 'processing';
    case Closed = 'closed';
}
