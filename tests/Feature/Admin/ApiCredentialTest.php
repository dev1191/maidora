<?php

use App\Domain\Identity\Support\PermissionCatalog;
use App\Models\ApiCredential;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Permission;

uses(RefreshDatabase::class);

beforeEach(function (): void {
    foreach (PermissionCatalog::allPermissions() as $permission) {
        Permission::findOrCreate($permission, 'web');
    }
});

it('allows admins to upload, view safe metadata, and delete Firebase service account credentials', function (): void {
    Storage::fake('local');

    $admin = User::factory()->create(['email_verified_at' => now()]);
    $admin->givePermissionTo(['admin.access', 'settings.manage']);

    $validJson = json_encode([
        'type' => 'service_account',
        'project_id' => 'maidora-prod',
        'private_key_id' => 'key-123',
        'private_key' => "-----BEGIN PRIVATE KEY-----\nFAKE_KEY\n-----END PRIVATE KEY-----\n",
        'client_email' => 'firebase-adminsdk@maidora-prod.iam.gserviceaccount.com',
    ], JSON_THROW_ON_ERROR);

    $file = UploadedFile::fake()->createWithContent('firebase-service-account.json', $validJson);

    $this->actingAs($admin)
        ->put('/admin/settings/api-credentials/firebase', [
            'name' => 'Firebase Cloud Messaging (FCM)',
            'is_active' => true,
            'credentials_file' => $file,
        ])
        ->assertRedirect();

    $record = ApiCredential::forProvider('firebase');
    expect($record)->not->toBeNull()
        ->and($record->is_active)->toBeTrue()
        ->and($record->meta['project_id'] ?? null)->toBe('maidora-prod')
        ->and($record->credentials['private_key'] ?? null)->toContain('FAKE_KEY');

    Storage::disk('local')->assertExists($record->file_path);

    // Ensure private_key never leaks to Inertia settings page props
    $this->actingAs($admin)
        ->get('/admin/settings?tab=api-credentials')
        ->assertOk()
        ->assertDontSee('FAKE_KEY')
        ->assertInertia(fn ($page) => $page
            ->where('apiCredentials.0.meta.project_id', 'maidora-prod')
            ->where('apiCredentials.0.has_credentials', true)
        );

    // Delete removes DB record and private file
    $storedPath = $record->file_path;
    $this->actingAs($admin)
        ->delete('/admin/settings/api-credentials/firebase')
        ->assertRedirect();

    expect(ApiCredential::forProvider('firebase'))->toBeNull();
    Storage::disk('local')->assertMissing($storedPath);
});

it('rejects invalid firebase service account json uploads', function (): void {
    Storage::fake('local');

    $admin = User::factory()->create(['email_verified_at' => now()]);
    $admin->givePermissionTo(['admin.access', 'settings.manage']);

    $invalidFile = UploadedFile::fake()->createWithContent('bad.json', json_encode(['hello' => 'world']));

    $this->actingAs($admin)
        ->put('/admin/settings/api-credentials/firebase', [
            'name' => 'Firebase',
            'credentials_file' => $invalidFile,
        ])
        ->assertSessionHasErrors('credentials_file');
});
