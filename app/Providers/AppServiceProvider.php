<?php

namespace App\Providers;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Policies\BookingPolicy;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Customer\Policies\UserAddressPolicy;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Notification\Contracts\OtpProvider;
use App\Domain\Notification\Contracts\PushProvider;
use App\Domain\Notification\Contracts\SmsProvider;
use App\Domain\Notification\Drivers\FcmPushProvider;
use App\Domain\Notification\Services\SmsProviderResolver;
use App\Models\User;
use App\Settings\EmailSettings;
use Carbon\CarbonImmutable;
use Dedoc\Scramble\Scramble;
use Dedoc\Scramble\Support\Generator\OpenApi;
use Dedoc\Scramble\Support\Generator\SecurityScheme;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(SmsProvider::class, fn (): SmsProvider => (new SmsProviderResolver)->resolveSms());
        $this->app->bind(OtpProvider::class, fn (): OtpProvider => (new SmsProviderResolver)->resolveOtp());
        $this->app->bind(PushProvider::class, FcmPushProvider::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->configureGates();
        $this->configureRateLimiters();
        $this->configureMailSettings();

        Scramble::configure()
            ->withDocumentTransformers(function (OpenApi $openApi): void {
                $openApi->secure(
                    SecurityScheme::http('bearer', 'Sanctum Bearer Token'),
                );
            });
    }

    private function configureMailSettings(): void
    {
        try {
            if (! Schema::hasTable('settings')) {
                return;
            }

            $email = $this->app->make(EmailSettings::class);
        } catch (\Throwable) {
            return;
        }

        config([
            'mail.default' => $email->mailer,
            'mail.from.address' => $email->from_address,
            'mail.from.name' => $email->from_name,
        ]);

        if ($email->mailer === 'smtp' && $email->host !== '') {
            config([
                'mail.mailers.smtp.host' => $email->host,
                'mail.mailers.smtp.port' => $email->port,
                'mail.mailers.smtp.username' => $email->username,
                'mail.mailers.smtp.password' => $email->password,
                'mail.mailers.smtp.encryption' => $email->encryption,
            ]);
        }

        if ($email->mailer === 'resend' && filled($email->api_key)) {
            config([
                'resend.api_key' => $email->api_key,
            ]);
        }
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }

    protected function configureGates(): void
    {
        Gate::policy(Booking::class, BookingPolicy::class);
        Gate::policy(UserAddress::class, UserAddressPolicy::class);

        Gate::before(function (User $user, string $ability): ?bool {
            if (! $user->isActive()) {
                return false;
            }

            return $user->hasRole(PermissionCatalog::ROLE_SUPER_ADMIN) ? true : null;
        });
    }

    protected function configureRateLimiters(): void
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
    }
}
