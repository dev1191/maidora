<?php

namespace App\Http\Controllers\Api\V1;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Throwable;

class HealthController extends ApiController
{
    public function __invoke(): JsonResponse
    {
        $dbOk = true;
        $cacheOk = true;

        try {
            DB::select('SELECT 1');
        } catch (Throwable) {
            $dbOk = false;
        }

        try {
            Cache::put('health:probe', 'ok', 10);
            $cacheOk = Cache::get('health:probe') === 'ok';
        } catch (Throwable) {
            $cacheOk = false;
        }

        $healthy = $dbOk && $cacheOk;

        return response()->json([
            'data' => [
                'status' => $healthy ? 'ok' : 'degraded',
                'server_time' => now()->utc()->toIso8601String(),
                'checks' => [
                    'database' => $dbOk ? 'ok' : 'fail',
                    'cache' => $cacheOk ? 'ok' : 'fail',
                ],
            ],
            'meta' => (object) [],
            'errors' => [],
        ], $healthy ? 200 : 503);
    }
}
