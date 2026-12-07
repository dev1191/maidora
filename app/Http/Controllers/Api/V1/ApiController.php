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
        return response()->json([
            'message' => $message,
            'data' => $data,
            'meta' => (object) $meta,
            'errors' => [],
        ], $status);
    }

    protected function error(string $message, int $status = 400): JsonResponse
    {
        return response()->json([
            'message' => $message,
            'data' => null,
            'meta' => (object) [],
            'errors' => [],
        ], $status);
    }
}
