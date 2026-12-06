<?php

namespace App\Domain\Notification\Drivers;

use App\Domain\Notification\Contracts\SmsProvider;
use App\Models\ApiCredential;
use Twilio\Rest\Client;

class TwilioSmsProvider implements SmsProvider
{
    public function providerKey(): string
    {
        return 'twilio';
    }

    public function send(string $phone, string $message): ?string
    {
        $credential = ApiCredential::forProvider('twilio');

        if ($credential === null || ! $credential->is_active) {
            return null;
        }

        $credentials = $credential->credentials ?? [];
        $accountSid = (string) ($credentials['account_sid'] ?? '');
        $authToken = (string) ($credentials['auth_token'] ?? '');
        $fromNumber = (string) ($credentials['from_number'] ?? '');

        if ($accountSid === '' || $authToken === '' || $fromNumber === '') {
            return null;
        }

        $client = new Client($accountSid, $authToken);
        $result = $client->messages->create($phone, [
            'from' => $fromNumber,
            'body' => $message,
        ]);

        return $result->sid;
    }
}
