<?php

use App\Domain\Identity\Models\UserDevice;
use App\Domain\Notification\Actions\SendUserPushAction;
use App\Domain\Notification\Contracts\PushProvider;
use App\Domain\Notification\Models\NotificationDelivery;
use App\Enums\DevicePlatform;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

test('authenticated user can register, list, and revoke their own devices', function () {
    $user = User::factory()->create();
    $otherUser = User::factory()->create();

    Sanctum::actingAs($user);

    $storeResponse = $this->postJson(route('api.v1.devices.store'), [
        'platform' => DevicePlatform::Android->value,
        'push_token' => 'fcm-token-abc-123',
        'device_id' => 'pixel-8',
        'app_version' => '1.0.0',
    ])->assertCreated();

    $deviceId = $storeResponse->json('data.id');

    $this->getJson(route('api.v1.devices.index'))
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $deviceId);

    $otherDevice = UserDevice::query()->create([
        'user_id' => $otherUser->id,
        'platform' => DevicePlatform::Ios,
        'push_token' => 'fcm-other-token',
        'push_token_hash' => hash('sha256', 'fcm-other-token'),
    ]);

    $this->deleteJson(route('api.v1.devices.destroy', $otherDevice))
        ->assertForbidden();

    $this->deleteJson(route('api.v1.devices.destroy', $deviceId))
        ->assertOk();

    expect(UserDevice::query()->findOrFail($deviceId)->revoked_at)->not->toBeNull();

    $this->getJson(route('api.v1.devices.index'))
        ->assertOk()
        ->assertJsonCount(0, 'data');
});

test('user can list notifications, mark single or all as read, and send a test push', function () {
    $user = User::factory()->create();
    $otherUser = User::factory()->create();

    UserDevice::query()->create([
        'user_id' => $user->id,
        'platform' => DevicePlatform::Web,
        'push_token' => 'fcm-web-token-1',
        'push_token_hash' => hash('sha256', 'fcm-web-token-1'),
    ]);

    $otherNotification = NotificationDelivery::query()->create([
        'user_id' => $otherUser->id,
        'channel' => 'push',
        'provider' => 'log',
        'event_type' => 'booking.confirmed',
        'recipient' => 'other-token',
        'status' => 'sent',
        'payload' => ['title' => 'Other', 'message' => 'Not yours'],
        'delivered_at' => now(),
    ]);

    Sanctum::actingAs($user);

    $this->postJson(route('api.v1.notifications.test-push'), [
        'title' => 'Hello Maidora',
        'body' => 'Testing FCM push',
    ])
        ->assertOk()
        ->assertJsonPath('data.sent_count', 1);

    NotificationDelivery::query()->create([
        'user_id' => $user->id,
        'channel' => 'in_app',
        'provider' => 'in_app',
        'event_type' => 'campaign.sent',
        'recipient' => (string) $user->id,
        'status' => 'sent',
        'payload' => ['title' => 'Promo', 'message' => '20% off'],
        'delivered_at' => now(),
    ]);

    $listResponse = $this->getJson(route('api.v1.notifications.index'))
        ->assertOk()
        ->assertJsonCount(2, 'data')
        ->assertJsonPath('meta.unread_count', 2);

    $firstId = $listResponse->json('data.0.id');

    $this->postJson(route('api.v1.notifications.read', $otherNotification))
        ->assertForbidden();

    $this->postJson(route('api.v1.notifications.read', $firstId))
        ->assertOk();

    $this->getJson(route('api.v1.notifications.index'))
        ->assertOk()
        ->assertJsonPath('meta.unread_count', 1);

    $this->postJson(route('api.v1.notifications.read-all'))
        ->assertOk()
        ->assertJsonPath('data.marked_read_count', 1);

    $this->getJson(route('api.v1.notifications.index'))
        ->assertOk()
        ->assertJsonPath('meta.unread_count', 0);
});

test('send user push action logs failed deliveries when provider throws', function () {
    $user = User::factory()->create();

    UserDevice::query()->create([
        'user_id' => $user->id,
        'platform' => DevicePlatform::Android,
        'push_token' => 'broken-token',
        'push_token_hash' => hash('sha256', 'broken-token'),
    ]);

    $failingProvider = new class implements PushProvider
    {
        public function providerKey(): string
        {
            return 'fcm';
        }

        public function send(string $deviceToken, string $title, string $body, array $data = []): ?string
        {
            throw new RuntimeException('Requested entity was not found.');
        }
    };

    $action = new SendUserPushAction($failingProvider);
    $sent = $action->execute($user, 'booking.assigned', 'Assigned', 'Worker assigned');

    expect($sent)->toBe(0);

    $delivery = NotificationDelivery::query()->where('user_id', $user->id)->firstOrFail();
    expect($delivery->status)->toBe('failed')
        ->and($delivery->error_message)->toBe('Requested entity was not found.');
});
