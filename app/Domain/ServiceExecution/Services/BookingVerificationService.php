<?php

namespace App\Domain\ServiceExecution\Services;

use App\Domain\Booking\Models\Booking;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class BookingVerificationService
{
    public function issueStartCode(Booking $booking): void
    {
        if ($booking->start_code_hash !== null && $booking->start_code_expires_at?->isFuture()) {
            return;
        }

        $this->issueCode($booking, 'start');
    }

    public function issueCompletionCode(Booking $booking): void
    {
        if ($booking->completion_code_hash !== null && $booking->completion_code_expires_at?->isFuture()) {
            return;
        }

        $this->issueCode($booking, 'completion');
    }

    public function validateStartCode(Booking $booking, string $code): void
    {
        $this->validateCode($booking, $code, 'start');
    }

    public function validateCompletionCode(Booking $booking, string $code): void
    {
        $this->validateCode($booking, $code, 'completion');
    }

    private function issueCode(Booking $booking, string $type): void
    {
        $code = str_pad((string) random_int(1000, 9999), 4, '0', STR_PAD_LEFT);

        $hashColumn = "{$type}_code_hash";
        $encryptedColumn = "{$type}_code_encrypted";
        $expiresColumn = "{$type}_code_expires_at";
        $attemptsColumn = "{$type}_code_attempts";
        $lockedUntilColumn = "{$type}_code_locked_until";

        $booking->update([
            $hashColumn => Hash::make($code),
            $encryptedColumn => Crypt::encryptString($code),
            $expiresColumn => now()->addMinutes($type === 'start' ? 30 : 60),
            $attemptsColumn => 0,
            $lockedUntilColumn => null,
        ]);
    }

    private function validateCode(Booking $booking, string $code, string $type): void
    {
        $outcome = DB::transaction(function () use ($booking, $code, $type): array {
            /** @var Booking $locked */
            $locked = Booking::query()->whereKey($booking->id)->lockForUpdate()->firstOrFail();

            $hashColumn = "{$type}_code_hash";
            $expiresColumn = "{$type}_code_expires_at";
            $attemptsColumn = "{$type}_code_attempts";
            $lockedUntilColumn = "{$type}_code_locked_until";
            $invalidKey = "invalid_{$type}_code";
            $expiredKey = "{$type}_code_expired";

            if ($locked->{$lockedUntilColumn}?->isFuture()) {
                return ['key' => $invalidKey, 'status' => 429];
            }

            if (
                $locked->{$hashColumn} === null
                || $locked->{$expiresColumn} === null
                || $locked->{$expiresColumn}->isPast()
            ) {
                return ['key' => $expiredKey, 'status' => 422];
            }

            if (! Hash::check($code, $locked->{$hashColumn})) {
                $attempts = $locked->{$attemptsColumn} + 1;
                $updates = [$attemptsColumn => $attempts];

                if ($attempts >= 5) {
                    $updates[$lockedUntilColumn] = now()->addMinutes(15);
                }

                $locked->update($updates);

                return [
                    'key' => $invalidKey,
                    'status' => $attempts >= 5 ? 429 : 422,
                ];
            }

            $locked->update([$attemptsColumn => 0]);

            return ['key' => null, 'status' => 200];
        });

        if ($outcome['status'] === 429) {
            throw new HttpResponseException(response()->json([
                'message' => $outcome['key'],
                'data' => null,
                'meta' => (object) [],
                'errors' => [$outcome['key'] => [$outcome['key']]],
            ], 429));
        }

        if ($outcome['key'] !== null) {
            throw ValidationException::withMessages([
                $outcome['key'] => [$outcome['key']],
            ]);
        }
    }
}
