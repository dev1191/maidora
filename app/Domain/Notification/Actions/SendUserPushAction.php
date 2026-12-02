<?php

namespace App\Domain\Notification\Actions;

use App\Domain\Notification\Contracts\PushProvider;
use App\Domain\Notification\Models\NotificationDelivery;
use App\Models\User;
use Throwable;

class SendUserPushAction
{
    public function __construct(
        private readonly PushProvider $pushProvider,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function execute(
        User $user,
        string $eventType,
        string $title,
        string $body,
        array $data = [],
    ): int {
        $devices = $user->devices()
            ->whereNull('revoked_at')
            ->get();

        $payload = array_merge($data, [
            'title' => $title,
            'message' => $body,
        ]);

        $sent = 0;

        foreach ($devices as $device) {
            try {
                $reference = $this->pushProvider->send(
                    $device->push_token,
                    $title,
                    $body,
                    $data,
                );

                NotificationDelivery::query()->create([
                    'user_id' => $user->id,
                    'channel' => 'push',
                    'provider' => $this->pushProvider->providerKey(),
                    'event_type' => $eventType,
                    'recipient' => $device->push_token,
                    'status' => 'sent',
                    'provider_reference' => $reference,
                    'payload' => $payload,
                    'delivered_at' => now(),
                ]);

                $sent++;
            } catch (Throwable $exception) {
                NotificationDelivery::query()->create([
                    'user_id' => $user->id,
                    'channel' => 'push',
                    'provider' => $this->pushProvider->providerKey(),
                    'event_type' => $eventType,
                    'recipient' => $device->push_token,
                    'status' => 'failed',
                    'payload' => $payload,
                    'error_message' => $exception->getMessage(),
                ]);
            }
        }

        return $sent;
    }
}
