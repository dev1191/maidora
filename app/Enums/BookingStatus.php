<?php

namespace App\Enums;

enum BookingStatus: string
{
    case Pending = 'pending';
    case Searching = 'searching';
    case Assigned = 'assigned';
    case Accepted = 'accepted';
    case Arriving = 'arriving';
    case Arrived = 'arrived';
    case InProgress = 'in_progress';
    case Completed = 'completed';
    case Cancelled = 'cancelled';
    case Failed = 'failed';
    case Disputed = 'disputed';
}
