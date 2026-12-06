<?php

namespace App\Domain\Notification\Services;

use App\Domain\Notification\Contracts\OtpProvider;
use App\Domain\Notification\Contracts\SmsProvider;
use App\Domain\Notification\Drivers\LogOtpProvider;
use App\Domain\Notification\Drivers\LogSmsProvider;
use App\Domain\Notification\Drivers\TwilioOtpProvider;
use App\Domain\Notification\Drivers\TwilioSmsProvider;
use App\Models\ApiCredential;
use Illuminate\Support\Facades\Schema;

class SmsProviderResolver
{
    /**
     * Supported SMS/OTP provider keys in priority order.
     *
     * @var list<string>
     */
    private const array PROVIDERS = ['twilio'];

    public function resolveSms(): SmsProvider
    {
        $activeProvider = $this->activeProviderKey();

        return match ($activeProvider) {
            'twilio' => new TwilioSmsProvider,
            default => new LogSmsProvider,
        };
    }

    public function resolveOtp(): OtpProvider
    {
        $activeProvider = $this->activeProviderKey();

        return match ($activeProvider) {
            'twilio' => new TwilioOtpProvider(new TwilioSmsProvider),
            default => new LogOtpProvider(new LogSmsProvider),
        };
    }

    private function activeProviderKey(): ?string
    {
        try {
            if (! Schema::hasTable('api_credentials')) {
                return null;
            }

            foreach (self::PROVIDERS as $provider) {
                $credential = ApiCredential::forProvider($provider);
                if ($credential !== null && $credential->is_active) {
                    return $provider;
                }
            }
        } catch (\Throwable) {
            return null;
        }

        return null;
    }
}
