<?php

namespace App\Enums;

enum OtpPurpose: string
{
    case Login = 'login';
    case Registration = 'registration';
    case PhoneChange = 'phone_change';
    case AccountRecovery = 'account_recovery';
}
