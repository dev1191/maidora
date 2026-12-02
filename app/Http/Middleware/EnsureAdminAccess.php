<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdminAccess
{
    /**
     * Ensure the authenticated user is active and authorized for the admin portal.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user === null || ! $user->canAccessAdmin()) {
            abort(403, 'You are not authorized to access the administration portal.');
        }

        return $next($request);
    }
}
