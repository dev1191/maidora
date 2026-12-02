<?php

namespace App\Domain\Notification\Contracts;

interface PushProvider
{
    public function providerKey(): string;

    /**
     * Send a push notification to a device token and return an optional provider message reference.
     *
     * @param  array<string, mixed>  $data
     */
    public function send(string $deviceToken, string $title, string $body, array $data = []): ?string;
}
