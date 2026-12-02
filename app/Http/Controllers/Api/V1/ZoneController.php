<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Zone\Actions\ResolveServiceZoneAction;
use App\Http\Requests\Api\V1\CheckZoneRequest;
use Illuminate\Http\JsonResponse;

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
}
