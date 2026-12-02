<?php

namespace App\Domain\Zone\Actions;

use App\Domain\Zone\Models\ServiceZone;
use App\Domain\Zone\Models\ZoneOperatingHour;
use Carbon\CarbonInterface;

class ResolveServiceZoneAction
{
    /**
     * Resolve the best matching active service zone for the given coordinates.
     *
     * @return array{covered: bool, zone: ServiceZone|null, distance_km: float|null, is_open: bool}
     */
    public function execute(float $latitude, float $longitude, ?CarbonInterface $at = null): array
    {
        $zones = ServiceZone::query()
            ->where('active', true)
            ->with('operatingHours')
            ->get();

        $bestZone = null;
        $bestDistance = null;

        foreach ($zones as $zone) {
            $distanceKm = $this->haversineDistanceKm(
                $latitude,
                $longitude,
                (float) $zone->center_latitude,
                (float) $zone->center_longitude,
            );

            $matches = is_array($zone->geometry) && count($zone->geometry) >= 3
                ? $this->pointInPolygon($latitude, $longitude, $zone->geometry)
                : $distanceKm <= (float) $zone->dispatch_radius_km;

            if (! $matches) {
                continue;
            }

            if ($bestDistance === null || $distanceKm < $bestDistance) {
                $bestZone = $zone;
                $bestDistance = round($distanceKm, 3);
            }
        }

        if ($bestZone === null) {
            return [
                'covered' => false,
                'zone' => null,
                'distance_km' => null,
                'is_open' => false,
            ];
        }

        return [
            'covered' => true,
            'zone' => $bestZone,
            'distance_km' => $bestDistance,
            'is_open' => $this->isZoneOpenAt($bestZone, $at ?? now()),
        ];
    }

    public function isZoneOpenAt(ServiceZone $zone, CarbonInterface $at): bool
    {
        if ($zone->operatingHours->isEmpty()) {
            return true;
        }

        $localTime = $at->toImmutable()->setTimezone($zone->timezone);
        $weekday = $localTime->dayOfWeekIso;

        /** @var ZoneOperatingHour|null $schedule */
        $schedule = $zone->operatingHours->firstWhere('weekday', $weekday);

        if ($schedule === null || $schedule->is_closed) {
            return false;
        }

        $current = $localTime->format('H:i:s');

        return $current >= $schedule->opens_at && $current <= $schedule->closes_at;
    }

    public function haversineDistanceKm(float $lat1, float $lng1, float $lat2, float $lng2): float
    {
        return haversine_distance_meters($lat1, $lng1, $lat2, $lng2) / 1000.0;
    }

    /**
     * Ray-casting algorithm for [latitude, longitude] polygon vertices.
     *
     * @param  array<int, array{0: float, 1: float}>  $polygon
     */
    private function pointInPolygon(float $latitude, float $longitude, array $polygon): bool
    {
        $inside = false;
        $count = count($polygon);

        for ($i = 0, $j = $count - 1; $i < $count; $j = $i++) {
            $xi = (float) ($polygon[$i][0] ?? 0);
            $yi = (float) ($polygon[$i][1] ?? 0);
            $xj = (float) ($polygon[$j][0] ?? 0);
            $yj = (float) ($polygon[$j][1] ?? 0);

            $intersect = (($yi > $longitude) !== ($yj > $longitude))
                && ($latitude < ($xj - $xi) * ($longitude - $yi) / (($yj - $yi) ?: 1e-12) + $xi);

            if ($intersect) {
                $inside = ! $inside;
            }
        }

        return $inside;
    }
}
