<?php

namespace App\Domain\Notification\Drivers;

use App\Domain\Identity\Models\UserDevice;
use App\Domain\Notification\Contracts\PushProvider;
use App\Models\ApiCredential;
use Kreait\Firebase\Exception\Messaging\InvalidMessage;
use Kreait\Firebase\Exception\Messaging\NotFound;
use Kreait\Firebase\Factory;
use Kreait\Firebase\Messaging\CloudMessage;
use Kreait\Firebase\Messaging\Notification;

class FcmPushProvider implements PushProvider
{
    public function __construct(
        private readonly LogPushProvider $fallback,
    ) {}

    public function providerKey(): string
    {
        $credential = ApiCredential::forProvider('firebase');

        return $credential?->is_active && $credential->hasCredentials()
            ? 'fcm'
            : $this->fallback->providerKey();
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function send(string $deviceToken, string $title, string $body, array $data = []): ?string
    {
        $credential = ApiCredential::forProvider('firebase');

        if ($credential === null || ! $credential->is_active || ! $credential->hasCredentials()) {
            return $this->fallback->send($deviceToken, $title, $body, $data);
        }

        $serviceAccount = $credential->credentials;
        if (! is_array($serviceAccount) || $serviceAccount === []) {
            return $this->fallback->send($deviceToken, $title, $body, $data);
        }

        if ($deviceToken === '') {
            return null;
        }

        $messaging = (new Factory)
            ->withServiceAccount($serviceAccount)
            ->createMessaging();

        /** @var array<non-empty-string, string> $stringData */
        $stringData = [];
        foreach ($data as $key => $value) {
            if ($key === '') {
                continue;
            }
            $stringData[(string) $key] = is_scalar($value) ? (string) $value : (json_encode($value) ?: '');
        }

        $message = CloudMessage::new()
            ->toToken($deviceToken)
            ->withNotification(Notification::create($title, $body))
            ->withData($stringData);

        try {
            $result = $messaging->send($message);
        } catch (NotFound|InvalidMessage $exception) {
            UserDevice::query()
                ->where('push_token_hash', hash('sha256', $deviceToken))
                ->whereNull('revoked_at')
                ->update(['revoked_at' => now()]);

            throw $exception;
        }

        return is_string($result['name'] ?? null) ? $result['name'] : null;
    }
}
