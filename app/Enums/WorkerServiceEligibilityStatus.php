<?php

namespace App\Enums;

enum WorkerServiceEligibilityStatus: string
{
    case Pending = 'pending';
    case Approved = 'approved';
    case Rejected = 'rejected';
    case Suspended = 'suspended';
}
