<?php

namespace App\Enums;

enum PayoutStatus: string
{
    case Pending = 'pending';
    case Processing = 'processing';
    case Paid = 'paid';
    case Failed = 'failed';
    case ExceptionHeld = 'exception_held';
    case Cancelled = 'cancelled';
}
