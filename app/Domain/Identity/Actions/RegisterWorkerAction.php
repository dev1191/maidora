<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Customer\Models\Referral;
use App\Domain\Customer\Models\ReferralCode;
use App\Domain\Worker\Actions\UpsertWorkerOnboardingProfileAction;
use App\Enums\ReferralStatus;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class RegisterWorkerAction
{
    public function __construct(
        private readonly NormalizePhoneAction $normalizePhone,
        private readonly UpsertWorkerOnboardingProfileAction $upsertWorkerProfile,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     * @return array{user: User, token: string}
     */
    public function execute(array $data): array
    {
        $phone = $this->normalizePhone->execute((string) $data['phone']);

        /** @var User|null $existing */
        $existing = User::query()->where('phone', $phone)->first();
        // OTP-created placeholder (no worker profile yet) may be completed here.
        $isCompletion = $existing !== null && $existing->workerProfile === null
            && $existing->app_type === 'worker';

        if ($existing !== null && ! $isCompletion) {
            throw ValidationException::withMessages([
                'phone' => ['An account with this phone number already exists.'],
            ]);
        }

        $referralCodeValue = isset($data['referral_code']) && $data['referral_code'] !== ''
            ? strtoupper(trim((string) $data['referral_code']))
            : null;

        /** @var array{user: User, token: string} $result */
        $result = DB::transaction(function () use ($data, $phone, $referralCodeValue, $existing, $isCompletion): array {
            $name = (string) $data['name'];
            $displayName = (string) ($data['display_name'] ?? $name);

            $attributes = [
                'name' => $name,
                'phone' => $phone,
                'app_type' => 'worker',
                'email' => $data['email'] ?? null,
                'password' => ! empty($data['password']) ? Hash::make((string) $data['password']) : ($existing ? $existing->password : null),
                'status' => UserStatus::Active,
                'phone_verified_at' => $existing ? $existing->phone_verified_at : now(),
            ];

            if ($isCompletion && $existing !== null) {
                $existing->forceFill($attributes)->save();
                $user = $existing;
            } else {
                $user = User::query()->create($attributes);
            }

            $this->upsertWorkerProfile->execute(
                user: $user,
                displayName: $displayName,
                homeZoneId: isset($data['home_zone_id']) ? (int) $data['home_zone_id'] : null,
            );

            if ($referralCodeValue !== null) {
                $referrerCode = ReferralCode::query()
                    ->where('code', $referralCodeValue)
                    ->where('is_active', true)
                    ->first();

                if ($referrerCode !== null && $referrerCode->user_id !== $user->id) {
                    Referral::query()->create([
                        'referrer_user_id' => $referrerCode->user_id,
                        'referred_user_id' => $user->id,
                        'referral_code_id' => $referrerCode->id,
                        'status' => ReferralStatus::Pending,
                        'referrer_reward_amount' => 100,
                        'referred_reward_amount' => 100,
                    ]);

                    $referrerCode->increment('total_referrals');
                }
            }

            $deviceName = (string) ($data['device_name'] ?? 'worker-app');
            $token = $user->createToken($deviceName)->plainTextToken;

            return [
                'user' => $user->fresh(['customerProfile', 'workerProfile']) ?? $user,
                'token' => $token,
            ];
        });

        return $result;
    }
}
