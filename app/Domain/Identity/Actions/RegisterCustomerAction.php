<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Customer\Models\Referral;
use App\Domain\Customer\Models\ReferralCode;
use App\Enums\ReferralStatus;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class RegisterCustomerAction
{
    public function __construct(
        private readonly NormalizePhoneAction $normalizePhone,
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
        // An OTP-created placeholder (phone only, no email yet) may be completed
        // by registration; a fully registered account cannot re-register.
        $isCompletion = $existing !== null && empty($existing->email);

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
            $attributes = [
                'name' => (string) $data['name'],
                'phone' => $phone,
                'app_type' => 'customer',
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

            CustomerProfile::query()->updateOrCreate(
                ['user_id' => $user->id],
                ['display_name' => (string) $data['name']],
            );

            ReferralCode::query()->firstOrCreate(
                ['user_id' => $user->id],
                ['code' => 'MAIDORA'.str_pad((string) $user->id, 4, '0', STR_PAD_LEFT), 'is_active' => true],
            );

            if ($referralCodeValue !== null) {
                $referrerCode = ReferralCode::query()
                    ->where('code', $referralCodeValue)
                    ->where('is_active', true)
                    ->first();

                if ($referrerCode !== null && $referrerCode->user_id !== $user->id && ! Referral::query()->where('referred_user_id', $user->id)->exists()) {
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

            $deviceName = (string) ($data['device_name'] ?? 'mobile-app');
            $token = $user->createToken($deviceName)->plainTextToken;

            return [
                'user' => $user->fresh(['customerProfile', 'workerProfile']) ?? $user,
                'token' => $token,
            ];
        });

        return $result;
    }
}
