<?php

namespace App\Domain\Booking\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ZoneServiceRule;
use App\Domain\Zone\Models\ServiceZone;
use App\Domain\Zone\Models\ZoneOperatingHour;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Settings\BookingSettings;
use Carbon\CarbonImmutable;
use Illuminate\Validation\ValidationException;

class GenerateScheduledSlotsAction
{
    public const int SLOT_INTERVAL_MINUTES = 30;

    /**
     * @return list<array{start_at: string, end_at: string, local_start: string, local_end: string, available: bool, remaining_capacity: int|null}>
     */
    public function execute(
        ServiceZone $zone,
        Service $service,
        string $localDate,
        int $durationMinutes,
    ): array {
        if (! $zone->active || ! $service->active) {
            return [];
        }

        /** @var ZoneServiceRule|null $rule */
        $rule = ZoneServiceRule::query()
            ->where('zone_id', $zone->id)
            ->where('service_id', $service->id)
            ->where('active', true)
            ->first();

        if ($rule === null || ! $rule->scheduled_enabled) {
            return [];
        }

        $date = CarbonImmutable::parse($localDate, $zone->timezone)->startOfDay();

        /** @var ZoneOperatingHour|null $hours */
        $hours = $zone->operatingHours()->where('weekday', $date->dayOfWeekIso)->first();

        if ($hours !== null && $hours->is_closed) {
            return [];
        }

        $opensAt = $hours !== null
            ? CarbonImmutable::parse($date->toDateString().' '.$hours->opens_at, $zone->timezone)
            : $date->setTime(7, 0);

        $closesAt = $hours !== null
            ? CarbonImmutable::parse($date->toDateString().' '.$hours->closes_at, $zone->timezone)
            : $date->setTime(20, 0);

        $bookingSettings = app(BookingSettings::class);
        $minNotice = max($rule->min_notice_minutes, $bookingSettings->min_lead_time_minutes);
        $earliestStartUtc = now()->toImmutable()->addMinutes($minNotice);

        $dayStartUtc = $opensAt->utc();
        $dayEndUtc = $closesAt->utc();

        $existingBookings = Booking::query()
            ->where('zone_id', $zone->id)
            ->where('booking_type', BookingType::Scheduled)
            ->whereNotIn('status', [BookingStatus::Cancelled, BookingStatus::Failed])
            ->where('scheduled_start_at', '<', $dayEndUtc)
            ->where('scheduled_end_at', '>', $dayStartUtc)
            ->get(['scheduled_start_at', 'scheduled_end_at']);

        $slots = [];
        $cursor = $opensAt;

        while ($cursor->addMinutes($durationMinutes)->lte($closesAt)) {
            $slotEndLocal = $cursor->addMinutes($durationMinutes);
            $slotStartUtc = $cursor->utc();
            $slotEndUtc = $slotEndLocal->utc();

            $meetsNotice = $slotStartUtc->gte($earliestStartUtc);

            $overlappingCount = $existingBookings->filter(function (Booking $b) use ($slotStartUtc, $slotEndUtc): bool {
                return $b->scheduled_start_at !== null
                    && $b->scheduled_end_at !== null
                    && $b->scheduled_start_at->lt($slotEndUtc)
                    && $b->scheduled_end_at->gt($slotStartUtc);
            })->count();

            $remaining = $rule->capacity_limit !== null
                ? max(0, $rule->capacity_limit - $overlappingCount)
                : null;

            $hasCapacity = $remaining === null || $remaining > 0;

            $slots[] = [
                'start_at' => $slotStartUtc->toIso8601String(),
                'end_at' => $slotEndUtc->toIso8601String(),
                'local_start' => $cursor->format('H:i'),
                'local_end' => $slotEndLocal->format('H:i'),
                'available' => $meetsNotice && $hasCapacity,
                'remaining_capacity' => $remaining,
            ];

            $cursor = $cursor->addMinutes(self::SLOT_INTERVAL_MINUTES);
        }

        return $slots;
    }

    public function assertSlotAvailable(
        ServiceZone $zone,
        int $serviceId,
        CarbonImmutable $startUtc,
        int $durationMinutes,
    ): CarbonImmutable {
        $endUtc = $startUtc->addMinutes($durationMinutes);

        /** @var ZoneServiceRule|null $rule */
        $rule = ZoneServiceRule::query()
            ->where('zone_id', $zone->id)
            ->where('service_id', $serviceId)
            ->where('active', true)
            ->first();

        if ($rule === null || ! $rule->scheduled_enabled) {
            throw ValidationException::withMessages([
                'scheduled_start_at' => ['Scheduled booking is not enabled for this service in the selected zone.'],
            ]);
        }

        $bookingSettings = app(BookingSettings::class);
        $minNotice = max($rule->min_notice_minutes, $bookingSettings->min_lead_time_minutes);

        if ($startUtc->lt(now()->toImmutable()->addMinutes($minNotice))) {
            throw ValidationException::withMessages([
                'scheduled_start_at' => ['Selected time does not meet the minimum notice period.'],
            ]);
        }

        $localStart = $startUtc->setTimezone($zone->timezone);
        $localEnd = $endUtc->setTimezone($zone->timezone);

        if ($localStart->toDateString() !== $localEnd->toDateString()) {
            throw ValidationException::withMessages([
                'scheduled_start_at' => ['Scheduled booking must complete within the same operating day.'],
            ]);
        }

        /** @var ZoneOperatingHour|null $hours */
        $hours = $zone->operatingHours()->where('weekday', $localStart->dayOfWeekIso)->first();

        if ($hours !== null) {
            if ($hours->is_closed) {
                throw ValidationException::withMessages([
                    'scheduled_start_at' => ['Service zone is closed on the selected day.'],
                ]);
            }

            if ($localStart->format('H:i:s') < $hours->opens_at || $localEnd->format('H:i:s') > $hours->closes_at) {
                throw ValidationException::withMessages([
                    'scheduled_start_at' => ['Selected slot falls outside zone operating hours.'],
                ]);
            }
        }

        if ($rule->capacity_limit !== null) {
            $overlappingCount = Booking::query()
                ->where('zone_id', $zone->id)
                ->where('booking_type', BookingType::Scheduled)
                ->whereNotIn('status', [BookingStatus::Cancelled, BookingStatus::Failed])
                ->where('scheduled_start_at', '<', $endUtc)
                ->where('scheduled_end_at', '>', $startUtc)
                ->lockForUpdate()
                ->count();

            if ($overlappingCount >= $rule->capacity_limit) {
                throw ValidationException::withMessages([
                    'scheduled_start_at' => ['Selected time slot has reached zone capacity.'],
                ]);
            }
        }

        return $endUtc;
    }
}
