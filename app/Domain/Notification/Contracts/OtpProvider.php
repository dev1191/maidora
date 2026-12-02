<?php

namespace App\Domain\Notification\Contracts;

use App\Enums\OtpPurpose;

interface OtpProvider
{
    public function providerKey(): string;

    /**
     * Deliver a one-time passcode to the normalized phone number.
     */
    public function dispatchOtp(string $phone, string $code, OtpPurpose $purpose): ?string;
}
