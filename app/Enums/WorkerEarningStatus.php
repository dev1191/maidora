<?php

namespace App\Enums;

enum WorkerEarningStatus: string
{
    case Pending = 'pending';
    case Available = 'available';
    case Reserved = 'reserved';
    case Paid = 'paid';
    case Reversed = 'reversed';
}
