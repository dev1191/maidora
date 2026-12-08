<?php

namespace App\Providers;

use App\Actions\Fortify\ResetUserPassword;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\StaffRole;
use App\Models\User;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use Laravel\Fortify\Fortify;
use LogicException;

class FortifyServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->instance(
            \Laravel\Fortify\Contracts\LogoutResponse::class,
            new class implements \Laravel\Fortify\Contracts\LogoutResponse
            {
                public function toResponse($request)
                {
                    return redirect('/admin/login');
                }
            },
        );
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureActions();
        $this->configureViews();
        $this->configureRateLimiting();
    }

    /**
     * Configure Fortify actions.
     */
    private function configureActions(): void
    {
        Fortify::resetUserPasswordsUsing(ResetUserPassword::class);

        Fortify::authenticateUsing(function (Request $request): ?User {
            $email = Str::lower((string) $request->input(Fortify::username()));
            $password = (string) $request->input('password');

            $user = User::query()
                ->where('email', $email)
                ->first();

            if ($user === null || $user->password === null) {
                return null;
            }

            if (! Hash::check($password, $user->password)) {
                return null;
            }

            if (! $user->canAccessAdmin()) {
                return null;
            }

            return $user;
        });
    }

    /**
     * Configure Fortify views.
     */
    private function configureViews(): void
    {
        Fortify::loginView(function (Request $request) {
            $demoAccounts = [];

            if (config('app.is_demo')) {
                $configuredAccounts = config('app.demo_login.accounts', []);

                if (! is_array($configuredAccounts)) {
                    throw new LogicException('Demo login accounts must be configured as a role-keyed array.');
                }

                foreach (array_keys(PermissionCatalog::roleMatrix()) as $role) {
                    if ($role === PermissionCatalog::ROLE_SUPER_ADMIN) {
                        continue;
                    }

                    $credentials = $configuredAccounts[$role] ?? null;

                    if (! is_array($credentials)) {
                        continue;
                    }

                    $email = $credentials['email'] ?? null;
                    $password = $credentials['password'] ?? null;

                    if (
                        ! is_string($email)
                        || ! is_string($password)
                        || trim($email) === ''
                        || trim($password) === ''
                        || filter_var(trim($email), FILTER_VALIDATE_EMAIL) === false
                    ) {
                        continue;
                    }

                    $demoAccounts[] = [
                        'role' => $role,
                        'label' => StaffRole::from($role)->label(),
                        'email' => Str::lower(trim($email)),
                        'password' => $password,
                    ];
                }
            }

            return Inertia::render('auth/login', [
                'canResetPassword' => Features::enabled(Features::resetPasswords()),
                'demoAccounts' => $demoAccounts,
                'status' => $request->session()->get('status'),
            ]);
        });

        Fortify::resetPasswordView(fn (Request $request) => Inertia::render('auth/reset-password', [
            'email' => $request->email,
            'token' => $request->route('token'),
            'passwordRules' => Password::defaults()->toPasswordRulesString(),
        ]));

        Fortify::requestPasswordResetLinkView(fn (Request $request) => Inertia::render('auth/forgot-password', [
            'status' => $request->session()->get('status'),
        ]));

        Fortify::verifyEmailView(fn (Request $request) => Inertia::render('auth/verify-email', [
            'status' => $request->session()->get('status'),
        ]));

        Fortify::twoFactorChallengeView(fn () => Inertia::render('auth/two-factor-challenge'));

        Fortify::confirmPasswordView(fn () => Inertia::render('auth/confirm-password'));
    }

    /**
     * Configure rate limiting.
     */
    private function configureRateLimiting(): void
    {
        RateLimiter::for('two-factor', function (Request $request) {
            return Limit::perMinute(5)->by($request->session()->get('login.id'));
        });

        RateLimiter::for('login', function (Request $request) {
            $throttleKey = Str::transliterate(Str::lower((string) $request->input(Fortify::username())).'|'.$request->ip());

            return Limit::perMinute(5)->by($throttleKey);
        });

        RateLimiter::for('passkeys', function (Request $request) {
            return Limit::perMinute(10)->by(
                ($request->input('credential.id') ?: $request->session()->getId()).'|'.$request->ip(),
            );
        });
    }
}
