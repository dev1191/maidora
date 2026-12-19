<?php

use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Notification\Actions\SendTemplatedNotificationAction;
use App\Domain\Notification\Models\NotificationTemplate;
use App\Models\User;
use App\Settings\EmailSettings;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

uses(RefreshDatabase::class);

function makeEmailSettingsAdmin(): User
{
    $permission = Permission::query()->firstOrCreate([
        'name' => 'settings.manage',
        'guard_name' => 'web',
    ]);

    $role = Role::query()->firstOrCreate([
        'name' => PermissionCatalog::ROLE_SUPER_ADMIN,
        'guard_name' => 'web',
    ]);
    $role->givePermissionTo($permission);

    $user = User::factory()->create();
    $user->assignRole($role);

    return $user;
}

it('updates email settings from admin settings', function (): void {
    $admin = makeEmailSettingsAdmin();

    $response = $this->actingAs($admin)->put(route('admin.settings.update'), [
        'platform_name' => 'Maidora',
        'tagline' => 'Trusted home care',
        'support_email' => 'support@maidora.test',
        'support_phone' => '+9779800000000',
        'default_timezone' => 'Asia/Kathmandu',
        'default_currency' => 'NPR',
        'date_format' => 'Y-m-d',
        'time_format' => 'H:i',
        'maintenance_mode' => false,
        'maintenance_text' => 'Brief maintenance. Please check back soon.',
        'min_lead_time_minutes' => 60,
        'cancellation_cutoff_minutes' => 120,
        'reschedule_cutoff_minutes' => 120,
        'offer_expiry_seconds' => 45,
        'max_dispatch_rounds' => 3,
        'quote_expiry_minutes' => 30,
        'mailer' => 'smtp',
        'host' => 'smtp.mailtrap.io',
        'port' => 2525,
        'username' => 'mailer-user',
        'password' => 'secret-pass',
        'encryption' => 'tls',
        'from_address' => 'no-reply@maidora.test',
        'from_name' => 'Maidora Mailer',
    ]);

    $response->assertRedirect();
    $response->assertSessionHasNoErrors();

    $settings = app(EmailSettings::class);
    $settings->refresh();

    expect($settings->mailer)->toBe('smtp')
        ->and($settings->host)->toBe('smtp.mailtrap.io')
        ->and($settings->port)->toBe(2525)
        ->and($settings->username)->toBe('mailer-user')
        ->and($settings->password)->toBe('secret-pass')
        ->and($settings->encryption)->toBe('tls')
        ->and($settings->from_address)->toBe('no-reply@maidora.test')
        ->and($settings->from_name)->toBe('Maidora Mailer');
});

it('creates, updates, toggles, renders, and deletes notification templates', function (): void {
    $admin = makeEmailSettingsAdmin();

    $this->actingAs($admin)
        ->post(route('admin.message-templates.store'), [
            'key' => 'booking.reminder',
            'name' => 'Booking Reminder',
            'channel' => 'email',
            'subject' => 'Reminder for #{{booking_number}}',
            'body' => 'Hi {{customer_name}}, your booking is tomorrow.',
            'variables' => ['booking_number', 'customer_name'],
            'is_active' => true,
        ])
        ->assertRedirect();

    $template = NotificationTemplate::query()->where('key', 'booking.reminder')->firstOrFail();

    $rendered = $template->render([
        'booking_number' => 'MD-101',
        'customer_name' => 'Asha',
    ]);

    expect($rendered['subject'])->toBe('Reminder for #MD-101')
        ->and($rendered['body'])->toBe('Hi Asha, your booking is tomorrow.');

    $this->actingAs($admin)
        ->put(route('admin.message-templates.update', $template), [
            'key' => 'booking.reminder',
            'name' => 'Booking Reminder Updated',
            'channel' => 'sms',
            'subject' => null,
            'body' => 'Reminder: #{{booking_number}}',
            'variables' => ['booking_number'],
            'is_active' => true,
        ])
        ->assertRedirect();

    expect($template->fresh()->channel)->toBe('sms');

    $this->actingAs($admin)
        ->patch(route('admin.message-templates.toggle', $template))
        ->assertRedirect();

    expect($template->fresh()->is_active)->toBeFalse();

    $this->actingAs($admin)
        ->delete(route('admin.message-templates.destroy', $template))
        ->assertRedirect();

    expect(NotificationTemplate::query()->whereKey($template->id)->exists())->toBeFalse();
});

it('dispatches templated email notification job', function (): void {
    Mail::fake();

    $user = User::factory()->create([
        'name' => 'Asha',
        'email' => 'asha@maidora.test',
    ]);

    NotificationTemplate::query()->create([
        'key' => 'booking.confirmed',
        'name' => 'Booking Confirmed',
        'channel' => 'email',
        'subject' => 'Booking #{{booking_number}} confirmed',
        'body' => 'Hi {{customer_name}}, your booking #{{booking_number}} is confirmed.',
        'variables' => ['booking_number', 'customer_name'],
        'is_active' => true,
    ]);

    $result = app(SendTemplatedNotificationAction::class)->execute(
        user: $user,
        templateKey: 'booking.confirmed',
        data: [
            'booking_number' => 'MD-202',
            'customer_name' => 'Asha',
        ],
    );

    expect($result)->toBeTrue();
});
