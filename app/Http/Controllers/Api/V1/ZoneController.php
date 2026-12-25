<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Zone\Actions\ResolveServiceZoneAction;
use App\Domain\Zone\Models\ServiceZone;
use App\Domain\Zone\Models\ZoneWaitlist;
use App\Http\Requests\Api\V1\CheckZoneRequest;
use App\Http\Requests\Api\V1\StoreZoneWaitlistRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ZoneController extends ApiController
{
    public function check(CheckZoneRequest $request, ResolveServiceZoneAction $action): JsonResponse
    {
        $result = $action->execute(
            (float) $request->validated('latitude'),
            (float) $request->validated('longitude'),
        );

        $zone = $result['zone'];

        return $this->success([
            'covered' => $result['covered'],
            'is_open' => $result['is_open'],
            'distance_km' => $result['distance_km'],
            'zone' => $zone ? [
                'id' => $zone->id,
                'name' => $zone->name,
                'code' => $zone->code,
                'timezone' => $zone->timezone,
                'dispatch_radius_km' => (float) $zone->dispatch_radius_km,
            ] : null,
        ]);
    }

    /**
     * List active service zones with distance from a given location.
     *
     * Query params:
     *   latitude  - optional, customer's latitude
     *   longitude - optional, customer's longitude
     */
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'latitude' => ['sometimes', 'numeric', 'between:-90,90'],
            'longitude' => ['sometimes', 'numeric', 'between:-180,180'],
        ]);

        $lat = $validated['latitude'] ?? null;
        $lon = $validated['longitude'] ?? null;

        $zones = ServiceZone::query()->where('active', true)->orderBy('name')->get();

        $data = $zones->map(function ($zone) use ($lat, $lon): array {
            $data = [
                'id' => $zone->id,
                'name' => $zone->name,
                'code' => $zone->code,
                'timezone' => $zone->timezone,
                'dispatch_radius_km' => (float) $zone->dispatch_radius_km,
                'distance_km' => null,
                'covered' => false,
            ];

            if ($lat !== null && $lon !== null) {
                $distance = $this->haversineDistanceKm(
                    (float) $lat,
                    (float) $lon,
                    (float) $zone->center_latitude,
                    (float) $zone->center_longitude,
                );
                $data['distance_km'] = round($distance, 3);
                $data['covered'] = $distance <= (float) $zone->dispatch_radius_km;
            }

            return $data;
        });

        return $this->success($data);
    }

    private function haversineDistanceKm(float $lat1, float $lng1, float $lat2, float $lng2): float
    {
        return haversine_distance_meters($lat1, $lng1, $lat2, $lng2) / 1000.0;
    }

    public function waitlist(StoreZoneWaitlistRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $waitlist = ZoneWaitlist::query()->create([
            'user_id' => $request->user()?->id,
            'phone' => $validated['phone'] ?? null,
            'pincode' => $validated['pincode'] ?? null,
            'latitude' => (float) $validated['latitude'],
            'longitude' => (float) $validated['longitude'],
        ]);

        return $this->success([
            'joined' => true,
            'waitlist_id' => $waitlist->id,
        ], status: 201);
    }
}
