<?php

namespace App\Domain\Dispatch\Services;

use App\Domain\Worker\Models\WorkerProfile;
use Illuminate\Support\Facades\Redis;
use Throwable;

class WorkerLocationStore
{
    public const string GEO_KEY = 'app:workers:geo';

    public function updateLocation(WorkerProfile $worker, float $latitude, float $longitude): void
    {
        if (! $this->shouldUseRedisGeo()) {
            return;
        }

        try {
            Redis::command('GEOADD', [self::GEO_KEY, $longitude, $latitude, (string) $worker->id]);
        } catch (Throwable) {
            // Authoritative coordinates remain persisted on worker_profiles.
        }
    }

    public function removeWorker(WorkerProfile $worker): void
    {
        if (! $this->shouldUseRedisGeo()) {
            return;
        }

        try {
            Redis::command('ZREM', [self::GEO_KEY, (string) $worker->id]);
        } catch (Throwable) {
            // Safe no-op when Redis is unavailable.
        }
    }

    /**
     * Return nearby worker IDs mapped to distance in meters, or null when Redis GEO is unavailable.
     *
     * @return array<int, int>|null
     */
    public function searchNearby(float $latitude, float $longitude, float $radiusKm): ?array
    {
        if (! $this->shouldUseRedisGeo()) {
            return null;
        }

        try {
            /** @var array<int, mixed> $results */
            $results = Redis::command('GEOSEARCH', [
                self::GEO_KEY,
                'FROMLONLAT',
                $longitude,
                $latitude,
                'BYRADIUS',
                $radiusKm,
                'km',
                'ASC',
                'WITHDIST',
            ]);

            $mapped = [];

            foreach ($results as $entry) {
                if (is_array($entry) && isset($entry[0], $entry[1])) {
                    $mapped[(int) $entry[0]] = (int) round(((float) $entry[1]) * 1000);
                }
            }

            return $mapped;
        } catch (Throwable) {
            return null;
        }
    }

    private function shouldUseRedisGeo(): bool
    {
        return config('cache.default') === 'redis' || config('queue.default') === 'redis';
    }
}
