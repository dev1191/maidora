<?php

namespace App\Domain\Notification\Drivers;

use App\Domain\Notification\Contracts\SmsProvider;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class LogSmsProvider implements SmsProvider
{
    public function providerKey(): string
    {
        return 'log_sms';
    }

    public function send(string $phone, string $message): ?string
    {
        $maskedPhone = Str::mask($phone, '*', 3, max(strlen($phone) - 5, 0));

        Log::info('SMS dispatch queued via log driver', [
            'provider' => $this->providerKey(),
            'destination' => $maskedPhone,
            'message_length' => strlen($message),
        ]);

        return 'log-'.Str::uuid()->toString();
    }
}
