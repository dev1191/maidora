<?php

namespace App\Domain\Notification\Drivers;

use App\Domain\Notification\Contracts\OtpProvider;
use App\Domain\Notification\Contracts\SmsProvider;
use App\Enums\OtpPurpose;

class LogOtpProvider implements OtpProvider
{
    public function __construct(
        private readonly SmsProvider $smsProvider,
    ) {}

    public function providerKey(): string
    {
        return $this->smsProvider->providerKey();
    }

    public function dispatchOtp(string $phone, string $code, OtpPurpose $purpose): ?string
    {
        $message = sprintf('Your Maidora %s verification code is %s. It expires in 5 minutes.', $purpose->value, $code);

        return $this->smsProvider->send($phone, $message);
    }
}
