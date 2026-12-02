<?php

use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Zone\Models\ServiceZone;
use App\Domain\Zone\Models\ZoneOperatingHour;
use App\Enums\WorkerApprovalStatus;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;

test('zone coverage endpoint resolves active zones, polygon geometry, and operating hours', function () {
    Carbon::setTestNow(Carbon::parse('2026-11-30 10:00:00', 'Asia/Kathmandu'));

    $zone = ServiceZone::factory()->create([
        'code' => 'KTM-CORE',
        'center_latitude' => 27.7172000,
        'center_longitude' => 85.3240000,
        'dispatch_radius_km' => 5.00,
        'timezone' => 'Asia/Kathmandu',
        'active' => true,
    ]);

    ZoneOperatingHour::query()->create([
        'zone_id' => $zone->id,
        'weekday' => now('Asia/Kathmandu')->dayOfWeekIso,
        'opens_at' => '07:00:00',
        'closes_at' => '20:00:00',
        'is_closed' => false,
    ]);

    $inside = $this->getJson('/api/v1/zones/check?latitude=27.7180&longitude=85.3250');
    $inside->assertOk()
        ->assertJsonPath('data.covered', true)
        ->assertJsonPath('data.is_open', true)
        ->assertJsonPath('data.zone.code', 'KTM-CORE');

    $outside = $this->getJson('/api/v1/zones/check?latitude=28.2096&longitude=83.9856');
    $outside->assertOk()
        ->assertJsonPath('data.covered', false)
        ->assertJsonPath('data.zone', null);

    Carbon::setTestNow();
});

test('creating customer address automatically attaches resolved zone id', function () {
    $zone = ServiceZone::factory()->create([
        'center_latitude' => 27.7172000,
        'center_longitude' => 85.3240000,
        'dispatch_radius_km' => 6.00,
        'active' => true,
    ]);

    $customer = User::factory()->phoneOnly()->create();
    Sanctum::actingAs($customer);

    $response = $this->postJson('/api/v1/addresses', [
        'label' => 'Home',
        'address_text' => 'Lazimpat, Kathmandu',
        'latitude' => 27.7215,
        'longitude' => 85.3220,
    ])->assertCreated();

    expect($response->json('data.zone_id'))->toBe($zone->id);
});

test('worker can submit onboarding profile and private kyc documents', function () {
    Storage::fake('local');

    $zone = ServiceZone::factory()->create(['active' => true]);
    $requiredType = WorkerDocumentType::factory()->create([
        'slug' => 'national_id',
        'is_required' => true,
        'requires_expiry' => false,
        'is_active' => true,
    ]);
    $expiryType = WorkerDocumentType::factory()->create([
        'slug' => 'police_clearance',
        'is_required' => true,
        'requires_expiry' => true,
        'is_active' => true,
    ]);
    $inactiveType = WorkerDocumentType::factory()->create([
        'slug' => 'retired_doc',
        'is_active' => false,
    ]);

    $user = User::factory()->phoneOnly()->create();
    Sanctum::actingAs($user);

    $this->postJson('/api/v1/worker/profile', [
        'display_name' => 'Kamala Thapa',
        'home_zone_id' => $zone->id,
    ])
        ->assertOk()
        ->assertJsonPath('data.approval_status', WorkerApprovalStatus::Pending->value);

    // Requires expiry date when requires_expiry is true.
    $this->postJson('/api/v1/worker/documents', [
        'document_type_id' => $expiryType->id,
        'file' => UploadedFile::fake()->create('clearance.pdf', 100, 'application/pdf'),
    ])->assertUnprocessable()->assertJsonValidationErrors(['expires_at']);

    // Rejects inactive document type.
    $this->postJson('/api/v1/worker/documents', [
        'document_type_id' => $inactiveType->id,
        'file' => UploadedFile::fake()->create('old.pdf', 100, 'application/pdf'),
    ])->assertUnprocessable()->assertJsonValidationErrors(['document_type_id']);

    $upload = $this->postJson('/api/v1/worker/documents', [
        'document_type_id' => $requiredType->id,
        'file' => UploadedFile::fake()->image('national_id.jpg'),
        'document_number' => 'CTZ-12345',
    ])->assertCreated();

    $upload->assertJsonMissingPath('data.storage_path');

    $doc = WorkerDocument::query()->firstOrFail();
    Storage::disk('local')->assertExists($doc->storage_path);

    $this->getJson('/api/v1/worker/profile/status')
        ->assertOk()
        ->assertJsonPath('data.onboarded', true)
        ->assertJsonPath('data.documents_checklist.0.submission_status', 'pending');
});
