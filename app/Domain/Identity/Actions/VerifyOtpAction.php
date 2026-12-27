<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Identity\Models\OtpChallenge;
use App\Enums\AppTypeEnum;
use App\Enums\OtpChallengeStatus;
use App\Enums\OtpPurpose;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class VerifyOtpAction
{
    public function __construct(
        private readonly NormalizePhoneAction $normalizePhone,
    ) {}

    /**
     * @return array{user: User, token: string, is_new_user: bool}
     */
    public function execute(
        string $rawPhone,
        string $code,
        OtpPurpose $purpose,
        AppTypeEnum $appType = AppTypeEnum::Customer,
        string $deviceName = 'mobile-app',
        string $email = '',
    ): array {
        $phone = $this->normalizePhone->execute($rawPhone);

        /** @var array{ok: true, user: User, token: string, is_new_user: bool}|array{ok: false, field: string, message: string} $outcome */
        $outcome = DB::transaction(function () use ($phone, $code, $purpose, $appType, $deviceName, $email): array {
            /** @var OtpChallenge|null $challenge */
            $challenge = OtpChallenge::query()
                ->where('phone', $phone)
                ->where('purpose', $purpose)
                ->where('status', OtpChallengeStatus::Pending)
                ->latest('id')
                ->lockForUpdate()
                ->first();

            if ($challenge === null) {
                return [
                    'ok' => false,
                    'field' => 'code',
                    'message' => 'No active verification challenge found. Request a new code.',
                ];
            }

            if ($challenge->isExpired()) {
                $challenge->update(['status' => OtpChallengeStatus::Expired]);

                return [
                    'ok' => false,
                    'field' => 'code',
                    'message' => 'Verification code has expired. Request a new code.',
                ];
            }

            if ($challenge->attempt_count >= $challenge->max_attempts) {
                $challenge->update(['status' => OtpChallengeStatus::Locked]);

                return [
                    'ok' => false,
                    'field' => 'code',
                    'message' => 'Too many invalid attempts. Request a new verification code.',
                ];
            }

            if (! Hash::check($code, $challenge->code_hash)) {
                $nextAttempts = $challenge->attempt_count + 1;
                $challenge->update([
                    'attempt_count' => $nextAttempts,
                    'status' => $nextAttempts >= $challenge->max_attempts
                        ? OtpChallengeStatus::Locked
                        : OtpChallengeStatus::Pending,
                ]);

                return [
                    'ok' => false,
                    'field' => 'code',
                    'message' => 'Invalid verification code.',
                ];
            }

            $isNewUser = false;

            /** @var User|null $user */
            $user = User::query()->where('phone', $phone)->lockForUpdate()->first();

            if ($user === null) {
                $isNewUser = true;
                $userEmail = $purpose === OtpPurpose::Registration ? $email : null;
                $user = User::query()->create([
                    'phone' => $phone,
                    'email' => $userEmail,
                    'app_type' => $appType->value,
                    'phone_verified_at' => now(),
                    'status' => UserStatus::Active,
                ]);

                if ($appType === AppTypeEnum::Customer) {
                    CustomerProfile::query()->create([
                        'user_id' => $user->id,
                        'display_name' => $user->name,
                        'preferences' => [],
                    ]);
                }
                // Worker placeholder: no WorkerProfile until register completes it.
            } else {
                if (! $user->isActive()) {
                    return [
                        'ok' => false,
                        'field' => 'phone',
                        'message' => 'This account is currently unavailable.',
                    ];
                }

                if ($user->phone_verified_at === null) {
                    $user->forceFill(['phone_verified_at' => now()])->save();
                }

                if ($appType === AppTypeEnum::Customer) {
                    if ($user->workerProfile && $user->customerProfile === null) {
                        return [
                            'ok' => false,
                            'field' => 'phone',
                            'message' => 'This account is registered as a worker. Please use the worker app.',
                        ];
                    }

                    if ($user->customerProfile === null) {
                        CustomerProfile::query()->create([
                            'user_id' => $user->id,
                            'display_name' => $user->name,
                            'preferences' => [],
                        ]);
                    }
                } elseif ($appType === AppTypeEnum::Worker) {
                    if ($user->workerProfile === null) {
                        if ($user->app_type === AppTypeEnum::Worker->value) {
                            // OTP-created placeholder awaiting register completion.
                            $isNewUser = true;
                        } else {
                            return [
                                'ok' => false,
                                'field' => 'phone',
                                'message' => 'This account is not registered as a worker. Please use the customer app.',
                            ];
                        }
                    }
                }
            }

            $challenge->update([
                'user_id' => $user->id,
                'status' => OtpChallengeStatus::Verified,
                'consumed_at' => now(),
            ]);

            $token = $user->createToken($deviceName)->plainTextToken;

            return [
                'ok' => true,
                'user' => $user->fresh(['customerProfile', 'workerProfile']) ?? $user,
                'token' => $token,
                'is_new_user' => $isNewUser,
            ];
        });

        if (! $outcome['ok']) {
            throw ValidationException::withMessages([
                $outcome['field'] => [$outcome['message']],
            ]);
        }

        return [
            'user' => $outcome['user'],
            'token' => $outcome['token'],
            'is_new_user' => $outcome['is_new_user'],
        ];
    }
}
