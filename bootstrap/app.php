<?php

use App\Http\Middleware\AttachRequestLogContext;
use App\Http\Middleware\BlockMutationsInDemoMode;
use App\Http\Middleware\EnsureAdminAccess;
use App\Http\Middleware\HandleAppearance;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\LogApiPayload;
use App\Http\Middleware\SetApiLocale;
use App\Http\Middleware\SetLocale;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        channels: __DIR__.'/../routes/channels.php',
        health: '/up',
        then: function (): void {
            Route::middleware('web')
                ->group(base_path('routes/admin.php'));
        },
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->trustProxies(at: '*');
        $middleware->encryptCookies(except: ['appearance', 'sidebar_state']);

        $middleware->alias([
            'admin.access' => EnsureAdminAccess::class,
            'demo.readonly' => BlockMutationsInDemoMode::class,
        ]);

        $middleware->redirectGuestsTo(fn (Request $request): string => route('login'));

        $middleware->web(append: [
            SetLocale::class,
            HandleAppearance::class,
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);

        $middleware->api(prepend: [
            SetApiLocale::class,
            AttachRequestLogContext::class,
        ]);

        $middleware->api(append: [
            LogApiPayload::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        $exceptions->respond(function (Response $response, Throwable $exception, Request $request) {
            if ($exception instanceof AuthenticationException && $request->is('api/*')) {
                return response()->json([
                    'message' => 'Unauthenticated.',
                    'code' => 'unauthenticated',
                    'data' => null,
                    'meta' => (object) ['server_time' => now()->toIso8601String()],
                    'errors' => [],
                ], 401);
            }

            if ($request->is('api/*') && $response->getStatusCode() === 404) {
                return response()->json([
                    'message' => 'Route not found.',
                    'code' => 'route_not_found',
                    'data' => null,
                    'meta' => (object) ['server_time' => now()->toIso8601String()],
                    'errors' => [],
                ], 404);
            }

            if (! $request->is('api/*') && in_array($response->getStatusCode(), [403, 404, 500, 503], true)) {
                return Inertia::render('errors/error', [
                    'status' => $response->getStatusCode(),
                ])->toResponse($request)->setStatusCode($response->getStatusCode());
            }

            return $response;
        });
    })->create();
