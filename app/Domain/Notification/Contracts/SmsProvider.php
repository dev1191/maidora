<?php

namespace App\Domain\Notification\Contracts;

interface SmsProvider
{
    public function providerKey(): string;

    /**
     * Send an SMS message and return an optional provider message reference.
     */
    public function send(string $phone, string $message): ?string;
}
