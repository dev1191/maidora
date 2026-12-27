<?php

namespace App\Providers;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Policies\BookingPolicy;
use App\Domain\Compensation\Listeners\CalculateBookingEarningListener;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Customer\Policies\UserAddressPolicy;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Notification\Contracts\OtpProvider;
use App\Domain\Notification\Contracts\PushProvider;
use App\Domain\Notification\Contracts\SmsProvider;
use App\Domain\Notification\Drivers\FcmPushProvider;
use App\Domain\Notification\Services\SmsProviderResolver;
use App\Domain\ServiceExecution\Events\ServiceCompleted;
use App\Models\User;
use App\Settings\EmailSettings;
use App\Settings\StorageSettings;
use Carbon\CarbonImmutable;
use Dedoc\Scramble\Scramble;
use Dedoc\Scramble\Support\Generator\OpenApi;
use Dedoc\Scramble\Support\Generator\SecurityScheme;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Gate;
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
        $this->configureMailSettings();
        $this->configureStorageSettings();

        Event::listen(ServiceCompleted::class, CalculateBookingEarningListener::class);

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

    private function configureStorageSettings(): void
    {
        try {
            if (! Schema::hasTable('settings')) {
                return;
            }

            $storage = $this->app->make(StorageSettings::class);
        } catch (\Throwable) {
            return;
        }

        if ($storage->driver === 'r2') {
            $endpoint = $storage->r2_endpoint !== ''
                ? $storage->r2_endpoint
                : ($storage->r2_account_id !== ''
                    ? "https://{$storage->r2_account_id}.r2.cloudflarestorage.com"
                    : '');

            config([
                'filesystems.disks.r2.key' => $storage->r2_access_key_id,
                'filesystems.disks.r2.secret' => $storage->r2_secret_access_key,
                'filesystems.disks.r2.region' => 'auto',
                'filesystems.disks.r2.bucket' => $storage->r2_bucket,
                'filesystems.disks.r2.endpoint' => $endpoint,
                'filesystems.disks.r2.url' => $storage->r2_public_url !== '' ? rtrim($storage->r2_public_url, '/') : null,
                'filesystems.disks.r2.use_path_style_endpoint' => $storage->r2_use_path_style,
                'media-library.disk_name' => 'r2',
            ]);

            return;
        }

        if ($storage->driver === 's3') {
            config([
                'filesystems.disks.s3.key' => $storage->s3_access_key_id,
                'filesystems.disks.s3.secret' => $storage->s3_secret_access_key,
                'filesystems.disks.s3.region' => $storage->s3_region ?: 'us-east-1',
                'filesystems.disks.s3.bucket' => $storage->s3_bucket,
                'filesystems.disks.s3.endpoint' => $storage->s3_endpoint !== '' ? $storage->s3_endpoint : null,
                'filesystems.disks.s3.url' => $storage->s3_public_url !== '' ? rtrim($storage->s3_public_url, '/') : null,
                'filesystems.disks.s3.use_path_style_endpoint' => $storage->s3_use_path_style,
                'media-library.disk_name' => 's3',
            ]);

            return;
        }

        if ($storage->driver === 'spaces') {
            $endpoint = $storage->do_endpoint !== ''
                ? $storage->do_endpoint
                : ($storage->do_region !== ''
                    ? "https://{$storage->do_region}.digitaloceanspaces.com"
                    : '');

            config([
                'filesystems.disks.spaces.key' => $storage->do_access_key_id,
                'filesystems.disks.spaces.secret' => $storage->do_secret_access_key,
                'filesystems.disks.spaces.region' => $storage->do_region ?: 'nyc3',
                'filesystems.disks.spaces.bucket' => $storage->do_bucket,
                'filesystems.disks.spaces.endpoint' => $endpoint,
                'filesystems.disks.spaces.url' => $storage->do_public_url !== '' ? rtrim($storage->do_public_url, '/') : null,
                'filesystems.disks.spaces.use_path_style_endpoint' => $storage->do_use_path_style,
                'media-library.disk_name' => 'spaces',
            ]);

            return;
        }

        config([
            'media-library.disk_name' => 'public',
        ]);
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
}
