<?php

namespace App\Enums;

enum PayoutAccountVerificationStatus: string
{
    case Pending = 'pending';
    case Verified = 'verified';
    case Rejected = 'rejected';
}
