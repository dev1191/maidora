<?php

declare(strict_types=1);

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class RateLimitServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        RateLimiter::for('otp-request', function (Request $request): array {
            $phone = preg_replace('/\s+/', '', (string) $request->input('phone', ''));

            return [
                Limit::perMinute(5)->by('otp-phone:'.hash('sha256', $phone)),
                Limit::perMinute(20)->by('otp-ip:'.$request->ip()),
            ];
        });

        RateLimiter::for('otp-verify', function (Request $request): array {
            $phone = preg_replace('/\s+/', '', (string) $request->input('phone', ''));

            return [
                Limit::perMinute(10)->by('otp-verify:'.hash('sha256', $phone).'|'.$request->ip()),
            ];
        });

        RateLimiter::for('contact-submit', function (Request $request): Limit {
            return Limit::perMinute(5)->by('contact:'.$request->ip());
        });

        RateLimiter::for('api', function (Request $request): Limit {
            $key = $request->user()?->id ? 'api-user:'.$request->user()->id : 'api-ip:'.$request->ip();

            return Limit::perMinute(120)->by($key);
        });

        RateLimiter::for('webhooks', function (Request $request): Limit {
            return Limit::perMinute(300)->by('webhook:'.$request->ip());
        });

        RateLimiter::for('worker-location', function (Request $request): Limit {
            $key = $request->user()?->id ? 'worker-loc:'.$request->user()->id : 'worker-loc-ip:'.$request->ip();

            return Limit::perMinute(240)->by($key);
        });
    }
}
