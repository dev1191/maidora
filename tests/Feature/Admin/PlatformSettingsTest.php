<?php

use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\DateFormat;
use App\Enums\TimeFormat;
use App\Settings\BookingSettings;
use App\Settings\GeneralSettings;
use Spatie\Activitylog\Models\Activity;

test('super admin can view and update platform settings with audit trail', function () {
    $admin = createStaffUser(PermissionCatalog::ROLE_SUPER_ADMIN);

    $this->actingAs($admin)
        ->get(route('admin.settings.edit'))
        ->assertOk();

    $response = $this->actingAs($admin)
        ->put(route('admin.settings.update'), [
            'platform_name' => 'Maidora Nepal',
            'tagline' => 'Care for Every Corner.',
            'support_email' => 'care@maidora.test',
            'support_phone' => '+9779800000099',
            'default_timezone' => 'Asia/Kathmandu',
            'default_currency' => 'npr',
            'date_format' => DateFormat::Iso->value,
            'time_format' => TimeFormat::Hour12->value,
            'maintenance_mode' => false,
            'maintenance_text' => 'Scheduled maintenance in progress. Please check back soon.',
            'min_lead_time_minutes' => 45,
            'cancellation_cutoff_minutes' => 90,
            'reschedule_cutoff_minutes' => 120,
            'offer_expiry_seconds' => 25,
            'max_dispatch_rounds' => 4,
            'quote_expiry_minutes' => 20,
            'reason' => 'Launch pilot configuration',
        ]);

    $response->assertRedirect();
    $response->assertSessionHasNoErrors();

    $general = app(GeneralSettings::class);
    $booking = app(BookingSettings::class);

    expect($general->platform_name)->toBe('Maidora Nepal');
    expect($general->default_currency)->toBe('NPR');
    expect($general->maintenance_text)->toBe('Scheduled maintenance in progress. Please check back soon.');
    expect($booking->offer_expiry_seconds)->toBe(25);

    $activity = Activity::query()->where('log_name', 'settings')->latest('id')->first();

    expect($activity)->not->toBeNull();
    expect($activity->causer_id)->toBe($admin->id);
    expect($activity->properties['reason'])->toBe('Launch pilot configuration');
});

test('staff without settings permission cannot access or update settings', function () {
    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);

    $this->actingAs($dispatcher)
        ->get(route('admin.settings.edit'))
        ->assertForbidden();

    $this->actingAs($dispatcher)
        ->put(route('admin.settings.update'), [
            'platform_name' => 'Tampered',
        ])
        ->assertForbidden();
});
