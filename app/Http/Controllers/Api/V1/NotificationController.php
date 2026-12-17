<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Notification\Actions\SendUserPushAction;
use App\Domain\Notification\Actions\UpdateNotificationPreferencesAction;
use App\Domain\Notification\Models\NotificationDelivery;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class NotificationController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $validated = $request->validate([
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
        ]);

        $perPage = (int) ($validated['per_page'] ?? 20);

        $paginator = NotificationDelivery::query()
            ->where('user_id', $user->id)
            ->whereIn('channel', ['push', 'in_app'])
            ->latest('id')
            ->paginate($perPage);

        $unreadCount = NotificationDelivery::query()
            ->where('user_id', $user->id)
            ->whereIn('channel', ['push', 'in_app'])
            ->unread()
            ->count();

        $items = [];

        foreach ($paginator->items() as $delivery) {
            $payload = $delivery->payload ?? [];

            $items[] = [
                'id' => $delivery->id,
                'channel' => $delivery->channel,
                'event_type' => $delivery->event_type,
                'status' => $delivery->status,
                'title' => $payload['title'] ?? null,
                'message' => $payload['message'] ?? null,
                'payload' => $payload,
                'delivered_at' => $delivery->delivered_at?->toIso8601String(),
                'read_at' => $delivery->read_at?->toIso8601String(),
            ];
        }

        return $this->success($items, [
            'unread_count' => $unreadCount,
            'current_page' => $paginator->currentPage(),
            'last_page' => $paginator->lastPage(),
            'per_page' => $paginator->perPage(),
            'total' => $paginator->total(),
        ]);
    }

    public function markRead(Request $request, NotificationDelivery $notification): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        abort_unless($notification->user_id === $user->id, 403);

        if ($notification->read_at === null) {
            $notification->update(['read_at' => now()]);
        }

        return $this->success([
            'id' => $notification->id,
            'read_at' => $notification->read_at?->toIso8601String(),
        ]);
    }

    public function markAllRead(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $updated = NotificationDelivery::query()
            ->where('user_id', $user->id)
            ->whereIn('channel', ['push', 'in_app'])
            ->unread()
            ->update(['read_at' => now()]);

        return $this->success([
            'marked_read_count' => $updated,
        ]);
    }

    public function sendTest(Request $request, SendUserPushAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $validated = $request->validate([
            'title' => ['nullable', 'string', 'max:120'],
            'body' => ['nullable', 'string', 'max:500'],
        ]);

        $sentCount = $action->execute(
            user: $user,
            eventType: 'push.test',
            title: $validated['title'] ?? 'Maidora Test Notification',
            body: $validated['body'] ?? 'Firebase push notifications are configured and working.',
            data: ['type' => 'test'],
        );

        return $this->success([
            'sent_count' => $sentCount,
        ]);
    }

    /**
     * Get notification preferences for the authenticated user.
     */
    public function preferences(Request $request, UpdateNotificationPreferencesAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $preferences = $action->getPreferences($user);

        return $this->success($preferences);
    }

    /**
     * Update notification preferences for the authenticated user.
     *
     * Body params:
     *   preferences - array of { type: 'topic'|'channel', category: string, enabled: boolean }
     */
    public function updatePreferences(
        Request $request,
        UpdateNotificationPreferencesAction $action,
    ): JsonResponse {
        /** @var User $user */
        $user = $request->user();

        $validated = $request->validate([
            'preferences' => ['required', 'array', 'min:1'],
            'preferences.*.type' => ['required', Rule::in(['topic', 'channel'])],
            'preferences.*.category' => ['required', 'string', 'max:50'],
            'preferences.*.enabled' => ['sometimes', 'boolean'],
        ]);

        $action->execute($user, $validated['preferences']);

        $preferences = $action->getPreferences($user);

        return $this->success($preferences);
    }
}
