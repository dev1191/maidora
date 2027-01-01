<?php

declare(strict_types=1);

namespace App\Domain\Notification\Actions;

use App\Domain\Identity\Models\UserDevice;
use App\Domain\Notification\Drivers\FcmPushProvider;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class SendMulticastPushAction
{
    public function __construct(
        private readonly FcmPushProvider $fcm,
    ) {}

    /**
     * Bulk-insert in-app notifications and send FCM multicast push (500 tokens/call).
     *
     * @param  array<int, int>  $userIds
     * @param  array<string, mixed>  $data
     * @return array{in_app: int, push_success: int, push_failure: int}
     */
    public function execute(
        array $userIds,
        string $eventType,
        string $title,
        string $body,
        array $data = [],
    ): array {
        $uniqueUserIds = array_values(array_unique($userIds));
        if ($uniqueUserIds === []) {
            return ['in_app' => 0, 'push_success' => 0, 'push_failure' => 0];
        }

        $now = now();
        $rows = array_map(fn (int $userId): array => [
            'id' => (string) Str::uuid(),
            'type' => $eventType,
            'notifiable_type' => 'App\\Models\\User',
            'notifiable_id' => $userId,
            'data' => json_encode([
                'title' => $title,
                'message' => $body,
                'event_type' => $eventType,
            ], JSON_UNESCAPED_UNICODE),
            'read_at' => null,
            'created_at' => $now,
            'updated_at' => $now,
        ], $uniqueUserIds);

        DB::table('notifications')->insert($rows);

        $tokens = UserDevice::query()
            ->whereIn('user_id', $uniqueUserIds)
            ->whereNull('revoked_at')
            ->whereNotNull('push_token')
            ->pluck('push_token')
            ->all();

        if ($tokens === []) {
            return ['in_app' => count($rows), 'push_success' => 0, 'push_failure' => 0];
        }

        try {
            $result = $this->fcm->sendMulticast(
                deviceTokens: $tokens,
                title: $title,
                body: $body,
                data: array_merge(['type' => $eventType], $data),
            );

            return [
                'in_app' => count($rows),
                'push_success' => $result['success'],
                'push_failure' => $result['failure'],
            ];
        } catch (\Throwable $e) {
            Log::warning('Multicast push failed', [
                'event_type' => $eventType,
                'users_count' => count($uniqueUserIds),
                'tokens_count' => count($tokens),
                'error' => $e->getMessage(),
            ]);

            return [
                'in_app' => count($rows),
                'push_success' => 0,
                'push_failure' => count($tokens),
            ];
        }
    }
}
