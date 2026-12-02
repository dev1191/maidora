<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Actions\GenerateScheduledSlotsAction;
use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Zone\Models\ServiceZone;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BookingSlotController extends ApiController
{
    public function index(Request $request, GenerateScheduledSlotsAction $action): JsonResponse
    {
        $validated = $request->validate([
            'zone_id' => ['required', 'integer', 'exists:service_zones,id'],
            'service_package_id' => ['required', 'integer', 'exists:service_packages,id'],
            'date' => ['required', 'date_format:Y-m-d'],
            'addon_ids' => ['sometimes', 'array'],
            'addon_ids.*' => ['integer'],
        ]);

        /** @var ServiceZone $zone */
        $zone = ServiceZone::query()->findOrFail((int) $validated['zone_id']);

        /** @var ServicePackage $package */
        $package = ServicePackage::query()->with('service')->findOrFail((int) $validated['service_package_id']);

        $addonIds = $validated['addon_ids'] ?? [];
        $addonDuration = $addonIds !== []
            ? (int) Addon::query()->where('active', true)->whereIn('id', $addonIds)->sum('duration_delta_minutes')
            : 0;

        $service = $package->service;

        $slots = $service !== null
            ? $action->execute(
                zone: $zone,
                service: $service,
                localDate: (string) $validated['date'],
                durationMinutes: $package->duration_minutes + $addonDuration,
            )
            : [];

        return $this->success($slots, [
            'zone_id' => $zone->id,
            'timezone' => $zone->timezone,
            'date' => $validated['date'],
        ]);
    }
}
