<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class BlockMutationsInDemoMode
{
    public function handle(Request $request, Closure $next): Response
    {
        if (
            is_demo()
            && in_array($request->method(), ['POST', 'PUT', 'PATCH', 'DELETE'], true)
        ) {
            if ($request->expectsJson() && ! $request->header('X-Inertia')) {
                return response()->json([
                    'message' => 'Action disabled in demo mode.',
                ], 403);
            }

            return back()->with('error', 'Action disabled in demo mode.');
        }

        return $next($request);
    }
}
