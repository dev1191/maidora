<?php

namespace App\Domain\Notification\Drivers;

use App\Domain\Notification\Contracts\OtpProvider;
use App\Enums\OtpPurpose;

class TwilioOtpProvider implements OtpProvider
{
    public function __construct(private readonly TwilioSmsProvider $smsProvider) {}

    public function providerKey(): string
    {
        return 'twilio';
    }

    public function dispatchOtp(string $phone, string $code, OtpPurpose $purpose): ?string
    {
        $appName = (string) config('app.name', 'Maidora');
        $message = "Your {$appName} verification code is {$code}.";

        return $this->smsProvider->send($phone, $message);
    }
}
