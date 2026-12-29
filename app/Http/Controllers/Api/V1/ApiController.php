<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

abstract class ApiController extends Controller
{
    /**
     * @param  array<string, mixed>  $meta
     */
    protected function success(
        mixed $data = null,
        array $meta = [],
        int $status = 200,
        string $message = 'Success',
    ): JsonResponse {
        $meta = array_merge([
            'server_time' => now()->toIso8601String(),
        ], $meta);

        return response()->json([
            'message' => $message,
            'data' => $data,
            'meta' => (object) $meta,
            'errors' => [],
        ], $status);
    }

    protected function error(string $message, int $status = 400, ?string $code = null): JsonResponse
    {
        $payload = [
            'message' => $message,
            'data' => null,
            'meta' => (object) [
                'server_time' => now()->toIso8601String(),
            ],
            'errors' => [],
        ];

        if ($code !== null) {
            $payload['code'] = $code;
        }

        return response()->json($payload, $status);
    }
}
