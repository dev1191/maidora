<?php

namespace App\Domain\Booking\States;

use App\Enums\BookingStatus;
use Illuminate\Validation\ValidationException;

final class BookingStateMachine
{
    /**
     * @return array<string, list<BookingStatus>>
     */
    public static function transitions(): array
    {
        return [
            BookingStatus::Pending->value => [
                BookingStatus::Searching,
                BookingStatus::Cancelled,
            ],
            BookingStatus::Searching->value => [
                BookingStatus::Assigned,
                BookingStatus::Failed,
                BookingStatus::Cancelled,
            ],
            BookingStatus::Assigned->value => [
                BookingStatus::Accepted,
                BookingStatus::Searching,
                BookingStatus::Cancelled,
            ],
            BookingStatus::Accepted->value => [
                BookingStatus::Arriving,
                BookingStatus::Searching,
                BookingStatus::Cancelled,
            ],
            BookingStatus::Arriving->value => [
                BookingStatus::Arrived,
                BookingStatus::Cancelled,
            ],
            BookingStatus::Arrived->value => [
                BookingStatus::InProgress,
                BookingStatus::Cancelled,
            ],
            BookingStatus::InProgress->value => [
                BookingStatus::Completed,
            ],
            BookingStatus::Completed->value => [
                BookingStatus::Disputed,
            ],
            BookingStatus::Cancelled->value => [],
            BookingStatus::Failed->value => [
                BookingStatus::Searching,
                BookingStatus::Assigned,
                BookingStatus::Cancelled,
            ],
            BookingStatus::Disputed->value => [],
        ];
    }

    public static function canTransition(BookingStatus $from, BookingStatus $to): bool
    {
        $allowed = self::transitions()[$from->value] ?? [];

        return in_array($to, $allowed, true);
    }

    public static function assertCanTransition(BookingStatus $from, BookingStatus $to): void
    {
        if (! self::canTransition($from, $to)) {
            throw ValidationException::withMessages([
                'status' => ["Transition from [{$from->value}] to [{$to->value}] is not permitted."],
            ]);
        }
    }
}
