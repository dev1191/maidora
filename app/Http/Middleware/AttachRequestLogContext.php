<?php

namespace App\Http\Middleware;

use App\Support\LoggingContext;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

class AttachRequestLogContext
{
    public function handle(Request $request, Closure $next): Response
    {
        $requestId = $request->header('X-Request-Id') ?: (string) Str::uuid();
        $user = $request->user();

        LoggingContext::attach([
            'request_id' => $requestId,
            'customer_id' => $user?->customerProfile?->id ?? $user?->id,
            'worker_id' => $user?->workerProfile?->id,
        ]);

        $response = $next($request);
        $response->headers->set('X-Request-Id', $requestId);

        return $response;
    }
}
