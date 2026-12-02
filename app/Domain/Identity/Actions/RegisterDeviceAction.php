<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Models\UserDevice;
use App\Enums\DevicePlatform;
use App\Models\User;

class RegisterDeviceAction
{
    public function execute(
        User $user,
        DevicePlatform $platform,
        string $pushToken,
        ?string $deviceId = null,
        ?string $appVersion = null,
    ): UserDevice {
        $tokenHash = hash('sha256', $pushToken);

        return UserDevice::query()->updateOrCreate(
            [
                'platform' => $platform,
                'push_token_hash' => $tokenHash,
            ],
            [
                'user_id' => $user->id,
                'push_token' => $pushToken,
                'device_id' => $deviceId,
                'app_version' => $appVersion,
                'last_seen_at' => now(),
                'revoked_at' => null,
            ],
        );
    }
}
