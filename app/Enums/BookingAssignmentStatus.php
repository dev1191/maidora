<?php

namespace App\Enums;

enum BookingAssignmentStatus: string
{
    case Offered = 'offered';
    case Accepted = 'accepted';
    case Rejected = 'rejected';
    case Expired = 'expired';
    case Cancelled = 'cancelled';
    case Assigned = 'assigned';
    case Completed = 'completed';
}
