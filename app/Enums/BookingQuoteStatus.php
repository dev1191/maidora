<?php

namespace App\Enums;

enum BookingQuoteStatus: string
{
    case Valid = 'valid';
    case Consumed = 'consumed';
    case Expired = 'expired';
    case Invalidated = 'invalidated';
}
