<?php

namespace App\Enums;

enum OtpChallengeStatus: string
{
    case Pending = 'pending';
    case Verified = 'verified';
    case Expired = 'expired';
    case Locked = 'locked';
    case Failed = 'failed';
}
