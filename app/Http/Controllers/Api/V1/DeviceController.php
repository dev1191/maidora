<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Identity\Actions\RegisterDeviceAction;
use App\Domain\Identity\Models\UserDevice;
use App\Enums\DevicePlatform;
use App\Http\Requests\Api\V1\RegisterDeviceRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DeviceController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $devices = $user->devices()
            ->whereNull('revoked_at')
            ->latest('last_seen_at')
            ->get()
            ->map(fn (UserDevice $device): array => [
                'id' => $device->id,
                'platform' => $device->platform->value,
                'device_id' => $device->device_id,
                'app_version' => $device->app_version,
                'last_seen_at' => $device->last_seen_at?->toIso8601String(),
            ])
            ->values()
            ->all();

        return $this->success($devices);
    }

    public function store(RegisterDeviceRequest $request, RegisterDeviceAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $device = $action->execute(
            user: $user,
            platform: DevicePlatform::from((string) $request->validated('platform')),
            pushToken: (string) $request->validated('push_token'),
            deviceId: $request->validated('device_id'),
            appVersion: $request->validated('app_version'),
        );

        return $this->success([
            'id' => $device->id,
            'platform' => $device->platform->value,
            'last_seen_at' => $device->last_seen_at?->toIso8601String(),
        ], status: 201);
    }

    public function destroy(Request $request, UserDevice $device): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        abort_unless($device->user_id === $user->id, 403);

        if ($device->revoked_at === null) {
            $device->update(['revoked_at' => now()]);
        }

        return $this->success([
            'id' => $device->id,
            'revoked_at' => $device->revoked_at?->toIso8601String(),
        ]);
    }
}
