<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetApiLocale
{
    /**
     * Handle an incoming API request and set app locale from Accept-Language.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $raw = strtolower((string) $request->header('Accept-Language', config('app.locale', 'en')));
        $locale = trim(explode(',', explode(';', $raw)[0])[0]);
        $locale = explode('-', $locale)[0];

        if (! in_array($locale, SetLocale::SUPPORTED, true)) {
            $locale = 'en';
        }

        app()->setLocale($locale);

        return $next($request);
    }
}
