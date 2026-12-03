<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Models\OtpChallenge;
use App\Domain\Notification\Contracts\OtpProvider;
use App\Enums\OtpChallengeStatus;
use App\Enums\OtpPurpose;
use App\Jobs\SendTemplatedNotificationJob;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class RequestOtpAction
{
    public const int RESEND_COOLDOWN_SECONDS = 60;

    public const int OTP_TTL_MINUTES = 5;

    public const int MAX_ATTEMPTS = 5;

    public const string DEMO_OTP_CODE = '123456';

    public function __construct(
        private readonly NormalizePhoneAction $normalizePhone,
        private readonly OtpProvider $otpProvider,
    ) {}

    /**
     * @return array{challenge: OtpChallenge, resend_after_seconds: int, demo_otp: string|null}
     */
    public function execute(string $rawPhone, OtpPurpose $purpose, ?string $ipAddress = null): array
    {
        $phone = $this->normalizePhone->execute($rawPhone);

        /** @var OtpChallenge|null $recent */
        $recent = OtpChallenge::query()
            ->where('phone', $phone)
            ->where('purpose', $purpose)
            ->where('status', OtpChallengeStatus::Pending)
            ->latest('requested_at')
            ->first();

        if ($recent !== null) {
            $secondsSinceLast = (int) $recent->requested_at->diffInSeconds(now(), false);

            if ($secondsSinceLast >= 0 && $secondsSinceLast < self::RESEND_COOLDOWN_SECONDS) {
                throw ValidationException::withMessages([
                    'phone' => ['Please wait before requesting another verification code.'],
                ]);
            }
        }

        $isDemo = is_demo();
        $code = $isDemo
            ? self::DEMO_OTP_CODE
            : str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        $user = User::query()->where('phone', $phone)->first();

        $challenge = DB::transaction(function () use ($phone, $purpose, $code, $user, $ipAddress, $isDemo): OtpChallenge {
            OtpChallenge::query()
                ->where('phone', $phone)
                ->where('purpose', $purpose)
                ->where('status', OtpChallengeStatus::Pending)
                ->update(['status' => OtpChallengeStatus::Expired]);

            return OtpChallenge::query()->create([
                'user_id' => $user?->id,
                'phone' => $phone,
                'purpose' => $purpose,
                'code_hash' => Hash::make($code),
                'expires_at' => now()->addMinutes(self::OTP_TTL_MINUTES),
                'attempt_count' => 0,
                'max_attempts' => self::MAX_ATTEMPTS,
                'provider' => $isDemo ? 'demo' : $this->otpProvider->providerKey(),
                'status' => OtpChallengeStatus::Pending,
                'ip_address' => $ipAddress,
                'requested_at' => now(),
            ]);
        });

        $providerReference = $isDemo
            ? 'demo-otp'
            : $this->otpProvider->dispatchOtp($phone, $code, $purpose);

        if ($providerReference !== null) {
            $challenge->update(['provider_reference' => $providerReference]);
        }

        if (! $isDemo && $user !== null) {
            $otpData = [
                'app_name' => config('app.name', 'Maidora'),
                'user_name' => $user->name,
                'otp_code' => $code,
                'expires_in' => self::OTP_TTL_MINUTES,
            ];

            SendTemplatedNotificationJob::dispatch(
                userId: $user->id,
                templateKey: 'otp.sms',
                data: $otpData,
            );

            if (filled($user->email)) {
                SendTemplatedNotificationJob::dispatch(
                    userId: $user->id,
                    templateKey: 'otp.verification',
                    data: $otpData,
                );
            }
        }

        return [
            'challenge' => $challenge,
            'resend_after_seconds' => self::RESEND_COOLDOWN_SECONDS,
            'demo_otp' => $isDemo ? $code : null,
        ];
    }
}
