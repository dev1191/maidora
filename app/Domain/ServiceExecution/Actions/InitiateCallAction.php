<?php

namespace App\Domain\ServiceExecution\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\ServiceExecution\Models\Call;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class InitiateCallAction
{
    public const int CALL_TTL_MINUTES = 30;

    public const int MAX_CALLS_PER_BOOKING_PER_HOUR = 5;

    /**
     * @return array{masked_number: string, expires_at: string}
     */
    public function execute(Booking $booking, User $caller): array
    {
        $this->verifyParticipant($booking, $caller);
        $this->verifyActiveBooking($booking);
        $this->checkRateLimit($booking);

        $counterparty = $this->resolveCounterparty($booking, $caller);
        $maskedNumber = mask_phone($counterparty->phone);
        $expiresAt = now()->addMinutes(self::CALL_TTL_MINUTES);

        DB::transaction(function () use ($booking, $caller, $counterparty, $maskedNumber, $expiresAt): void {
            Call::query()->create([
                'booking_id' => $booking->id,
                'caller_id' => $caller->id,
                'counterparty_id' => $counterparty->id,
                'masked_number' => $maskedNumber,
                'expires_at' => $expiresAt,
                'status' => 'initiated',
                'audit_note' => 'Call bridge initiated via API',
            ]);
        });

        return [
            'masked_number' => $maskedNumber,
            'expires_at' => $expiresAt->toIso8601String(),
        ];
    }

    private function verifyParticipant(Booking $booking, User $caller): void
    {
        $isCustomer = $booking->customer_id === $caller->id;
        $isWorker = $booking->activeAssignment?->worker?->user_id === $caller->id;

        if (! $isCustomer && ! $isWorker) {
            throw ValidationException::withMessages([
                'booking' => ['You are not a participant in this booking.'],
            ]);
        }
    }

    private function verifyActiveBooking(Booking $booking): void
    {
        $activeStatuses = [
            'assigned', 'accepted', 'arriving', 'arrived', 'in_progress',
        ];

        if (! in_array($booking->status->value, $activeStatuses, true)) {
            throw ValidationException::withMessages([
                'booking' => ['Call bridge is only available for active bookings.'],
            ]);
        }
    }

    private function checkRateLimit(Booking $booking): void
    {
        $callCount = Call::query()
            ->where('booking_id', $booking->id)
            ->where('created_at', '>=', now()->subHour())
            ->count();

        if ($callCount >= self::MAX_CALLS_PER_BOOKING_PER_HOUR) {
            throw ValidationException::withMessages([
                'booking' => ['Call rate limit exceeded. Try again later.'],
            ]);
        }
    }

    private function resolveCounterparty(Booking $booking, User $caller): User
    {
        if ($booking->customer_id === $caller->id) {
            /** @var User|null $workerUser */
            $workerUser = $booking->activeAssignment?->worker?->user;

            if ($workerUser === null) {
                throw ValidationException::withMessages([
                    'booking' => ['No assigned worker available for call.'],
                ]);
            }

            return $workerUser;
        }

        return $booking->customer;
    }
}
