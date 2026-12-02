<?php

namespace App\Enums;

enum WorkerEarningSourceType: string
{
    case Booking = 'booking';
    case Shift = 'shift';
    case Adjustment = 'adjustment';
    case Reversal = 'reversal';
}
