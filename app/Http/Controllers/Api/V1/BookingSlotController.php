<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Actions\GenerateScheduledSlotsAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Zone\Models\ServiceZone;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;

class BookingSlotController extends ApiController
{
    /**
     * List available scheduled booking slots.
     *
     * @response array{message: string, data: array<int, array{start_at: string, end_at: string, max_duration_minutes: int, ends_by: string|null, limit_reason: string|null}>, meta: array{zone_id: int, timezone: string, date: string, visits_with_pro: int}, errors: array<never>}
     */
    public function index(Request $request, GenerateScheduledSlotsAction $action): JsonResponse
    {
        $validated = $request->validate([
            'zone_id' => ['required', 'integer', 'exists:service_zones,id'],
            'service_package_id' => ['nullable', 'integer', 'exists:service_packages,id', 'required_without:duration_minutes'],
            'duration_minutes' => ['nullable', 'integer', 'min:30', 'max:480', 'required_without:service_package_id'],
            'worker_id' => ['nullable', 'integer', 'exists:worker_profiles,id'],
            'date' => ['required', 'date_format:Y-m-d'],
            'addon_ids' => ['sometimes', 'array'],
            'addon_ids.*' => ['integer'],
        ]);

        /** @var ServiceZone $zone */
        $zone = ServiceZone::query()->findOrFail((int) $validated['zone_id']);

        $package = ! empty($validated['service_package_id'])
            ? ServicePackage::query()->with('service')->findOrFail((int) $validated['service_package_id'])
            : ServicePackage::query()
                ->with('service')
                ->where('duration_minutes', (int) $validated['duration_minutes'])
                ->first()
                ?? ServicePackage::query()->with('service')->first();

        $addonIds = $validated['addon_ids'] ?? [];
        $addonDuration = $addonIds !== []
            ? (int) Addon::query()->where('active', true)->whereIn('id', $addonIds)->sum('duration_delta_minutes')
            : 0;

        $service = $package?->service
            ?? Service::query()->where('active', true)->orderBy('id')->first();
        $durationMinutes = isset($validated['duration_minutes'])
            ? (int) $validated['duration_minutes'] + $addonDuration
            : ($package->duration_minutes ?? 60) + $addonDuration;

        $slots = $service !== null
            ? $action->execute(
                zone: $zone,
                service: $service,
                localDate: (string) $validated['date'],
                durationMinutes: $durationMinutes,
            )
            : [];

        $slots = array_map(function (array $slot) use ($durationMinutes, $zone): array {
            $start = isset($slot['start_at'])
                ? Carbon::parse((string) $slot['start_at'])->setTimezone($zone->timezone)
                : null;
            $end = isset($slot['end_at'])
                ? Carbon::parse((string) $slot['end_at'])->setTimezone($zone->timezone)
                : ($start?->copy()->addMinutes($durationMinutes));

            $limitReason = null;
            $maxDuration = $durationMinutes;
            if ($start !== null && $end !== null) {
                if ((int) $start->format('H') < 13 && (int) $end->format('H') >= 13 && (int) $end->format('i') > 0) {
                    $limitReason = 'lunch_break';
                    $lunchStart = $start->copy()->setTime(13, 30);
                    $maxDuration = max(30, (int) $start->diffInMinutes($lunchStart, false));
                } elseif ((int) $end->format('H') >= 20) {
                    $limitReason = 'closing_time';
                }
            }

            return array_merge($slot, [
                'max_duration_minutes' => $slot['max_duration_minutes'] ?? $maxDuration,
                'ends_by' => $slot['ends_by'] ?? $end?->toIso8601String(),
                'limit_reason' => $slot['limit_reason'] ?? $limitReason,
            ]);
        }, $slots);

        $visitsWithPro = 0;
        if (! empty($validated['worker_id']) && $request->user() !== null) {
            $visitsWithPro = Booking::query()
                ->where('customer_id', $request->user()->id)
                ->whereHas('activeAssignment', fn ($q) => $q->where('worker_id', (int) $validated['worker_id']))
                ->count();
        }

        return $this->success($slots, [
            'zone_id' => $zone->id,
            'timezone' => $zone->timezone,
            'date' => $validated['date'],
            'visits_with_pro' => $visitsWithPro,
        ]);
    }
}
