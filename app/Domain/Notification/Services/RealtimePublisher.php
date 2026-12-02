<?php

namespace App\Domain\Notification\Services;

use App\Domain\Notification\Contracts\PushProvider;
use App\Domain\Notification\Models\NotificationDelivery;
use App\Models\User;
use Illuminate\Contracts\Events\ShouldDispatchAfterCommit;
use Illuminate\Support\Facades\Broadcast;
use Throwable;

class RealtimePublisher
{
    public function __construct(
        private readonly PushProvider $pushProvider,
    ) {}

    /**
     * Broadcast a realtime event and record an audit delivery entry.
     *
     * @param  array<string, mixed>  $payload
     */
    public function publishEvent(
        object $event,
        string $eventType,
        ?User $recipientUser = null,
        ?string $channel = null,
        array $payload = [],
    ): NotificationDelivery {
        $status = 'sent';
        $errorMessage = null;

        try {
            if ($event instanceof ShouldDispatchAfterCommit) {
                event($event);
            } else {
                Broadcast::event($event);
            }
        } catch (Throwable $exception) {
            $status = 'failed';
            $errorMessage = $exception->getMessage();
        }

        return NotificationDelivery::query()->create([
            'user_id' => $recipientUser?->id,
            'channel' => 'realtime',
            'provider' => (string) config('broadcasting.default', 'reverb'),
            'event_type' => $eventType,
            'recipient' => $channel,
            'status' => $status,
            'payload' => $payload,
            'error_message' => $errorMessage,
            'delivered_at' => $status === 'sent' ? now() : null,
        ]);
    }

    /**
     * Send a push notification to a device token and record an audit delivery entry.
     *
     * @param  array<string, mixed>  $data
     */
    public function sendPush(
        User $recipientUser,
        string $deviceToken,
        string $eventType,
        string $title,
        string $body,
        array $data = [],
    ): NotificationDelivery {
        $status = 'sent';
        $reference = null;
        $errorMessage = null;

        try {
            $reference = $this->pushProvider->send($deviceToken, $title, $body, $data);
        } catch (Throwable $exception) {
            $status = 'failed';
            $errorMessage = $exception->getMessage();
        }

        return NotificationDelivery::query()->create([
            'user_id' => $recipientUser->id,
            'channel' => 'push',
            'provider' => $this->pushProvider->providerKey(),
            'event_type' => $eventType,
            'recipient' => $deviceToken,
            'status' => $status,
            'provider_reference' => $reference,
            'payload' => [
                'title' => $title,
                'body' => $body,
                'data' => $data,
            ],
            'error_message' => $errorMessage,
            'delivered_at' => $status === 'sent' ? now() : null,
        ]);
    }
}
