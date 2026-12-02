<?php

namespace App\Enums;

enum CompensationModel: string
{
    case Hourly = 'hourly';
    case PerBooking = 'per_booking';
    case PerShift = 'per_shift';
    case Hybrid = 'hybrid';
}
