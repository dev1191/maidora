<?php

namespace App\Domain\Notification\Drivers;

use App\Domain\Notification\Contracts\PushProvider;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class LogPushProvider implements PushProvider
{
    public function providerKey(): string
    {
        return 'log_fcm';
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function send(string $deviceToken, string $title, string $body, array $data = []): ?string
    {
        $reference = 'fcm-'.Str::uuid()->toString();

        Log::info('Push notification dispatched', [
            'provider' => $this->providerKey(),
            'reference' => $reference,
            'device_token' => $deviceToken,
            'title' => $title,
            'body' => $body,
            'data' => $data,
        ]);

        return $reference;
    }
}
