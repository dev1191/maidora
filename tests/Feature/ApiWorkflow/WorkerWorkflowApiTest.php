<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingItem;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Dispatch\Actions\CreateWorkerOfferAction;
use App\Domain\Notification\Contracts\OtpProvider;
use App\Domain\Support\Models\BookingIssue;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Domain\Zone\Models\ZoneOperatingHour;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingIssueSeverity;
use App\Enums\BookingIssueStatus;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\OtpPurpose;
use App\Enums\ShiftStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;

if (! function_exists('wfBindOtp')) {
    function wfBindOtp(): object
    {
        $spy = new class implements OtpProvider
        {
            public ?string $lastCode = null;

            public function providerKey(): string
            {
                return 'fake_sms';
            }

            public function dispatchOtp(string $phone, string $code, OtpPurpose $purpose): ?string
            {
                $this->lastCode = $code;

                return 'fake-ref';
            }
        };
        app()->instance(OtpProvider::class, $spy);

        return $spy;
    }
}

function wfZone(): ServiceZone
{
    $zone = ServiceZone::factory()->create([
        'code' => 'KTM-WF',
        'center_latitude' => 27.7172,
        'center_longitude' => 85.3240,
        'dispatch_radius_km' => 10,
        'active' => true,
    ]);
    ZoneOperatingHour::query()->create([
        'zone_id' => $zone->id,
        'weekday' => now('Asia/Kathmandu')->dayOfWeekIso,
        'opens_at' => '00:00:00',
        'closes_at' => '23:59:00',
        'is_closed' => false,
    ]);

    return $zone;
}

function wfService(): Service
{
    $cat = ServiceCategory::query()->create([
        'name' => 'Cleaning WF',
        'slug' => 'clean-wf-'.uniqid(),
        'is_active' => true,
        'display_order' => 1,
    ]);

    return Service::query()->create([
        'category_id' => $cat->id,
        'name' => 'WF Clean',
        'slug' => 'wf-clean-'.uniqid(),
        'base_price' => 500,
        'duration_minutes' => 60,
        'is_active' => true,
        'active' => true,
        'supports_instant' => true,
        'supports_scheduled' => true,
    ]);
}

/** Approved worker user+profile (admin arrangement). */
function wfApprovedWorker(string $phone, ?ServiceZone $zone = null): array
{
    $user = User::factory()->phoneOnly()->create(['phone' => $phone, 'app_type' => 'worker']);
    $profile = WorkerProfile::factory()->approved()->create([
        'user_id' => $user->id,
        'home_zone_id' => $zone?->id,
        'availability_status' => WorkerAvailabilityStatus::Offline,
    ]);

    return [$user, $profile];
}

function wfBookingFor(WorkerProfile $worker, Service $service): array
{
    $customer = User::factory()->create(['phone' => '+9779800888999']);
    $zone = ServiceZone::findOrFail($worker->home_zone_id);
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
        'latitude' => '27.7172000',
        'longitude' => '85.3240000',
    ]);
    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'address_id' => $address->id,
        'zone_id' => $zone->id,
        'booking_type' => BookingType::Instant,
        'status' => BookingStatus::Searching,
        'scheduled_start_at' => now()->addMinutes(20),
        'scheduled_end_at' => now()->addMinutes(80),
        'duration_minutes' => 60,
    ]);
    BookingItem::query()->create([
        'booking_id' => $booking->id,
        'item_type' => 'package',
        'service_id' => $service->id,
        'name_snapshot' => $service->name,
        'duration_minutes' => 60,
        'unit_price' => 500,
        'quantity' => 1,
        'total_price' => 500,
    ]);
    $offer = app(CreateWorkerOfferAction::class)->execute($booking, $worker, 1, 120, 0.9);

    return [$customer, $booking, $offer];
}

// ---------------------------------------------------------------- journey
test('worker journey: steps 1-16 sequential', function () {
    Carbon::setTestNow(Carbon::parse(now()->toDateString().' 10:00:00', 'Asia/Kathmandu'));
    Storage::fake('local');
    Queue::fake();

    // Step 1: launch config only + zones/check after GPS
    $this->getJson('/api/v1/config')->assertOk()
        ->assertJsonStructure(['message', 'data' => ['maintenance', 'app', 'locale', 'currency', 'booking'], 'meta', 'errors'])
        ->assertJsonPath('data.maintenance.enabled', false);

    $zone = wfZone();
    $service = wfService();
    $this->getJson('/api/v1/zones/check?latitude=27.7180&longitude=85.3250')->assertOk()
        ->assertJsonPath('data.covered', true)
        ->assertJsonPath('data.zone.id', $zone->id);

    // Setup arrangement for step 2/3: worker account exists (register endpoint tested separately in step 3 test;
    // new-user OTP verify with app_type=worker is asserted separately and currently fails per PDF - see step 2 test)
    [$user, $profile] = wfApprovedWorker('+9779800888001', $zone);
    // journey worker starts pending for onboarding steps, then admin approves after docs/services
    $profile->update(['approval_status' => WorkerApprovalStatus::Pending, 'approved_at' => null]);

    // Step 2: OTP login (existing worker)
    $spy = wfBindOtp();
    $this->postJson('/api/v1/auth/otp/request', ['phone' => '+9779800888001', 'purpose' => 'login', 'app_type' => 'worker'])
        ->assertStatus(202)->assertJsonPath('data.challenge_id', fn ($v) => $v !== null);
    $verify = $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800888001', 'code' => $spy->lastCode, 'purpose' => 'login',
        'app_type' => 'worker', 'device_name' => 'worker-phone',
    ])->assertOk()->assertJsonPath('data.token_type', 'Bearer')->assertJsonPath('data.is_new_user', false);
    $token = (string) $verify->json('data.token');
    $this->withToken($token);

    // Step 4: basic profile + me + emergency + device
    $this->postJson('/api/v1/worker/profile', ['display_name' => 'Journey Worker', 'home_zone_id' => $zone->id])
        ->assertOk()->assertJsonPath('data.display_name', 'Journey Worker');
    $this->getJson('/api/v1/me')->assertOk()->assertJsonPath('data.phone', '+9779800888001');
    $this->patchJson('/api/v1/me', ['name' => 'Journey Worker'])->assertOk();
    $ec = $this->postJson('/api/v1/me/emergency-contacts', [
        'name' => 'Kin', 'phone' => '+9779800888011', 'relationship' => 'Sibling', 'is_primary' => true,
    ])->assertCreated();
    $this->patchJson("/api/v1/me/emergency-contacts/{$ec->json('data.id')}", ['name' => 'Kin Updated'])->assertOk();
    $this->deleteJson("/api/v1/me/emergency-contacts/{$ec->json('data.id')}")->assertOk();
    $device = $this->postJson('/api/v1/devices', [
        'platform' => 'android', 'push_token' => 'push-wf-1', 'device_id' => 'dev-wf-1',
    ])->assertCreated();
    $this->deleteJson("/api/v1/devices/{$device->json('data.id')}")->assertOk();

    // Step 5: KYC documents (one per type)
    $docType = WorkerDocumentType::factory()->create(['is_active' => true, 'requires_expiry' => false, 'is_required' => true]);
    $this->post('/api/v1/worker/documents', [
        'document_type_id' => $docType->id,
        'file' => UploadedFile::fake()->image('id.jpg'),
        'document_number' => 'CIT-WF-1',
    ], ['Authorization' => 'Bearer '.$token])->assertCreated();

    // Step 6: services
    $this->getJson('/api/v1/worker/services?scope=all')->assertOk();
    $this->patchJson('/api/v1/worker/services', ['service_ids' => [$service->id], 'experience' => '1_3y'])
        ->assertOk()->assertJsonPath('data.0.service_id', $service->id)->assertJsonPath('data.0.selected', true);

    // Step 7: status poll (pending), then admin approval (arrangement), re-poll
    $this->getJson('/api/v1/worker/profile/status')->assertOk()
        ->assertJsonPath('data.approval_status', 'pending');
    $profile->fresh()->update(['approval_status' => WorkerApprovalStatus::Approved, 'approved_at' => now()]);
    $this->getJson('/api/v1/worker/profile/status')->assertOk()
        ->assertJsonPath('data.approval_status', 'approved');
    // drop stale guard-cached user/relations so token auth re-resolves fresh workerProfile
    auth()->forgetGuards();
    $this->withToken($token);

    // Step 8: plan/rules/availability prep
    $this->getJson('/api/v1/worker/plan')->assertOk();
    $this->getJson('/api/v1/worker/plans')->assertOk();
    $this->getJson('/api/v1/worker/attendance-rules')->assertOk()->assertJsonStructure(['data' => ['rules']]);
    $this->postJson('/api/v1/worker/attendance-rules/accept')->assertOk()->assertJsonStructure(['data' => ['accepted_at']]);
    $this->getJson('/api/v1/worker/availability')->assertOk();
    $this->patchJson('/api/v1/worker/availability', ['instant_enabled' => true])->assertOk()
        ->assertJsonPath('data.instant_enabled', true);

    // Step 9: day start -> delay -> check-in -> online -> location -> today (-> offline checked in step 9 test)
    $this->postJson('/api/v1/worker/day/start', ['latitude' => 27.7172, 'longitude' => 85.3240])->assertOk();
    $this->postJson('/api/v1/worker/day/delay', ['delay_minutes' => 10, 'delay_reason' => 'Traffic'])->assertOk()
        ->assertJsonPath('data.delay_minutes', 10);
    $this->postJson('/api/v1/worker/attendance/check-in', ['latitude' => 27.7172, 'longitude' => 85.3240])->assertOk()
        ->assertJsonPath('data.online', true);
    $this->postJson('/api/v1/worker/availability/online')->assertOk()->assertJsonPath('data.availability_status', 'online');
    $this->postJson('/api/v1/worker/location', ['latitude' => 27.7175, 'longitude' => 85.3242, 'accuracy_m' => 12])
        ->assertOk()->assertJsonPath('data.location_accuracy_m', 12);
    $this->getJson('/api/v1/worker/today')->assertOk()->assertJsonPath('data.checked_in', true);

    // Step 10: offer -> accept -> jobs
    [$customer, $booking, $offer] = wfBookingFor($profile->fresh(), $service);
    $this->getJson('/api/v1/worker/offers')->assertOk()->assertJsonPath('data.0.booking_id', $booking->id);
    $this->postJson("/api/v1/worker/offers/{$offer->id}/accept")->assertOk();
    $this->getJson('/api/v1/worker/bookings')->assertOk();
    $this->getJson("/api/v1/worker/bookings/{$booking->id}")->assertOk()->assertJsonPath('data.id', $booking->id);

    // Step 11: eta / arriving / start-code-refresh / arrived / start
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/eta", ['eta_minutes' => 15])->assertOk()
        ->assertJsonPath('data.eta_minutes', 15);
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/arriving")->assertOk()->assertJsonPath('data.status', 'arriving');
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/start-code/refresh")->assertOk();
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/arrived")->assertOk()->assertJsonPath('data.status', 'arrived');

    Sanctum::actingAs($customer);
    $startCode = $this->getJson("/api/v1/bookings/{$booking->id}")->assertOk()->json('data.verification.start_code');
    auth()->forgetGuards();
    $this->withToken($token);
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/start", ['code' => $startCode])->assertOk()
        ->assertJsonPath('data.status', 'in_progress');

    // Step 12: call + chat + complete + rating (rate customer)
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/call")->assertOk();
    $chat = $this->getJson("/api/v1/bookings/{$booking->id}/chat")->assertOk();
    $convId = $chat->json('data.id');
    $this->postJson("/api/v1/conversations/{$convId}/messages", ['body' => 'I am here'])->assertCreated();
    $this->getJson("/api/v1/conversations/{$convId}/messages")->assertOk();

    Sanctum::actingAs($customer);
    $completionCode = $this->getJson("/api/v1/bookings/{$booking->id}")->assertOk()->json('data.verification.completion_code');
    auth()->forgetGuards();
    $this->withToken($token);
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/complete", [
        'completion_code' => $completionCode,
        'checklist_snapshot' => [['item' => 'Kitchen', 'done' => true]],
    ])->assertOk()->assertJsonPath('data.status', 'completed');
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/rating", ['rating' => 5, 'comment' => 'Great customer'])
        ->assertCreated()->assertJsonPath('data.rating', 5);

    // Step 13: attendance / leave
    $this->getJson('/api/v1/worker/attendance')->assertOk();
    $leave = $this->postJson('/api/v1/worker/leave', [
        'leave_date' => now()->addDays(3)->toDateString(), 'reason' => 'Family',
    ])->assertCreated();
    $this->getJson('/api/v1/worker/leave')->assertOk();
    $this->deleteJson("/api/v1/worker/leave/{$leave->json('data.id')}")->assertOk();

    // Step 14: earnings / statements / payouts / payout accounts
    $this->getJson('/api/v1/worker/earnings')->assertOk()->assertJsonStructure(['data' => ['daily_statements', 'summary']]);
    $this->getJson('/api/v1/worker/statements/'.now()->toDateString())->assertOk()->assertJsonPath('data.date', now()->toDateString());
    $this->get('/api/v1/worker/statements/monthly', ['Authorization' => 'Bearer '.$token])->assertOk();
    $this->get('/api/v1/worker/statements/tax-certificate', ['Authorization' => 'Bearer '.$token])->assertOk();
    $acct = $this->postJson('/api/v1/worker/payout-accounts', [
        'method' => 'bank_transfer', 'account_label' => 'Main', 'holder_name' => 'Journey Worker',
        'account_identifier_encrypted' => 'enc-123456', 'account_last4' => '3456', 'is_default' => true,
    ])->assertCreated();
    $this->getJson('/api/v1/worker/payout-accounts')->assertOk();
    $this->patchJson("/api/v1/worker/payout-accounts/{$acct->json('data.id')}", ['account_label' => 'Main v2'])->assertOk();
    // Keep a second active account so deleting the first respects the "only active account" guard.
    $this->postJson('/api/v1/worker/payout-accounts', [
        'method' => 'bank_transfer', 'account_label' => 'Backup', 'holder_name' => 'Journey Worker',
        'account_identifier_encrypted' => 'enc-789012', 'account_last4' => '9012', 'is_default' => false,
    ])->assertCreated();
    $this->getJson('/api/v1/worker/payouts')->assertOk();
    $this->deleteJson("/api/v1/worker/payout-accounts/{$acct->json('data.id')}")->assertOk();

    // Step 15: performance
    $this->getJson('/api/v1/worker/performance')->assertOk();
    $this->getJson('/api/v1/worker/bonus-progress')->assertOk();
    $this->getJson('/api/v1/worker/red-cards')->assertOk();
    $this->getJson('/api/v1/worker/ratings')->assertOk();
    $this->getJson('/api/v1/worker/regulars')->assertOk();

    // Step 16: sos + worker emergency-contacts + notifications + logout
    (new RoleAndPermissionSeeder)->run(); // arrangement: SOS queries admin.access permission
    auth()->forgetGuards();
    $this->withToken($token);
    $this->postJson('/api/v1/worker/sos', ['booking_id' => $booking->id, 'notes' => 'Need help'])->assertCreated();
    $wec = $this->postJson('/api/v1/worker/emergency-contacts', [
        'name' => 'WF Kin', 'phone' => '+9779800888012', 'relationship' => 'Friend', 'is_primary' => false,
    ])->assertCreated();
    $this->getJson('/api/v1/worker/emergency-contacts')->assertOk();
    $this->patchJson("/api/v1/worker/emergency-contacts/{$wec->json('data.id')}", ['name' => 'WF Kin2'])->assertOk();
    $this->deleteJson("/api/v1/worker/emergency-contacts/{$wec->json('data.id')}")->assertOk();
    $this->getJson('/api/v1/notifications')->assertOk();

    $this->postJson('/api/v1/auth/logout')->assertOk();
    expect($user->fresh()->tokens()->count())->toBe(0);

    Carbon::setTestNow();
});

// ---------------------------------------------------------------- step tests
test('step 1: launch config cacheable envelope and zones/check needs GPS coords', function () {
    $r = $this->getJson('/api/v1/config')->assertOk();
    expect($r->json())->toHaveKeys(['message', 'data', 'meta', 'errors']);
    $this->getJson('/api/v1/zones/check')->assertUnprocessable();
    $this->getJson('/api/v1/zones')->assertOk(); // exists but PDF says not on launch (client guidance, not server gate)
});

test('step 2: new worker OTP verify returns token + is_new_user per PDF', function () {
    $spy = wfBindOtp();
    $this->postJson('/api/v1/auth/otp/request', ['phone' => '+9779800888002', 'purpose' => 'login', 'app_type' => 'worker'])
        ->assertStatus(202);
    // PDF: verify with app_type=worker returns Bearer + is_new_user=true for new worker, then register step follows
    $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800888002', 'code' => $spy->lastCode, 'purpose' => 'login',
        'app_type' => 'worker', 'device_name' => 'w1',
    ])->assertOk()->assertJsonPath('data.token_type', 'Bearer')->assertJsonPath('data.is_new_user', true);
});

test('step 3: register new worker creates account+profile shell and token', function () {
    $zone = wfZone();
    $this->postJson('/api/v1/auth/register/worker', [
        'name' => 'New Worker', 'phone' => '+9779800888003', 'display_name' => 'Newbie',
        'email' => 'new.worker@example.com', 'home_zone_id' => $zone->id, 'device_name' => 'w-phone',
    ])->assertCreated()->assertJsonPath('data.token_type', 'Bearer')
        ->assertJsonPath('data.user.phone', '+9779800888003');
    expect(User::where('phone', '+9779800888003')->first()?->workerProfile)->not->toBeNull();
    // duplicate email -> 422
    $this->postJson('/api/v1/auth/register/worker', [
        'name' => 'Dup', 'phone' => '+9779800888004', 'email' => 'new.worker@example.com',
    ])->assertUnprocessable()->assertJsonValidationErrors(['email']);
});

test('step 4: worker profile requires display_name and active home zone', function () {
    [$user] = wfApprovedWorker('+9779800888013');
    Sanctum::actingAs($user);
    $this->postJson('/api/v1/worker/profile', [])->assertUnprocessable()->assertJsonValidationErrors(['display_name']);
    $inactive = ServiceZone::factory()->create(['active' => false]);
    $this->postJson('/api/v1/worker/profile', ['display_name' => 'X', 'home_zone_id' => $inactive->id])
        ->assertUnprocessable()->assertJsonValidationErrors(['home_zone_id']);
});

test('step 5: document upload enforces expiry only when type requires it, mime and size', function () {
    Storage::fake('local');
    [$user] = wfApprovedWorker('+9779800888014');
    Sanctum::actingAs($user);
    $expiry = WorkerDocumentType::factory()->create(['is_active' => true, 'requires_expiry' => true]);
    $plain = WorkerDocumentType::factory()->create(['is_active' => true, 'requires_expiry' => false]);
    // missing future expiry for expiry-type -> 422
    $this->post('/api/v1/worker/documents', [
        'document_type_id' => $expiry->id,
        'file' => UploadedFile::fake()->create('a.pdf', 100, 'application/pdf'),
    ])->assertUnprocessable()->assertJsonValidationErrors(['expires_at']);
    // past expiry -> 422
    $this->post('/api/v1/worker/documents', [
        'document_type_id' => $expiry->id,
        'file' => UploadedFile::fake()->create('a.pdf', 100, 'application/pdf'),
        'expires_at' => now()->subDay()->toDateString(),
    ])->assertUnprocessable()->assertJsonValidationErrors(['expires_at']);
    // valid future expiry -> 201
    $this->post('/api/v1/worker/documents', [
        'document_type_id' => $expiry->id,
        'file' => UploadedFile::fake()->create('a.pdf', 100, 'application/pdf'),
        'expires_at' => now()->addYear()->toDateString(),
    ])->assertCreated();
    // bad mime -> 422
    $this->post('/api/v1/worker/documents', [
        'document_type_id' => $plain->id,
        'file' => UploadedFile::fake()->create('a.gif', 100, 'image/gif'),
    ])->assertUnprocessable()->assertJsonValidationErrors(['file']);
    // >5MB -> 422
    $this->post('/api/v1/worker/documents', [
        'document_type_id' => $plain->id,
        'file' => UploadedFile::fake()->create('big.pdf', 6000, 'application/pdf'),
    ])->assertUnprocessable()->assertJsonValidationErrors(['file']);
});

test('step 6: services list scope=all includes catalogue, patch requires min 1', function () {
    [$user, $profile] = wfApprovedWorker('+9779800888015');
    $s = wfService();
    Sanctum::actingAs($user);
    $this->getJson('/api/v1/worker/services?scope=all')->assertOk()
        ->assertJsonPath('data.0.selected', false);
    $this->patchJson('/api/v1/worker/services', ['service_ids' => []])->assertUnprocessable();
    $this->patchJson('/api/v1/worker/services', ['service_ids' => [$s->id]])->assertOk()
        ->assertJsonPath('data.0.selected', true);
});

test('step 7: approval gate blocks day-start, check-in and online until approved', function () {
    $zone = wfZone();
    [$user, $profile] = wfApprovedWorker('+9779800888016', $zone);
    $profile->update(['approval_status' => WorkerApprovalStatus::Pending, 'approved_at' => null]);
    $user->unsetRelation('workerProfile');
    Sanctum::actingAs($user);
    // PDF step 7: "day-start/online calls fail until approval passes" (server-side gate)
    $dayStart = $this->postJson('/api/v1/worker/day/start', ['latitude' => 27.7172, 'longitude' => 85.3240]);
    expect($dayStart->status())->toBeIn([403, 422], 'day/start must be blocked for unapproved worker, got '.$dayStart->status().' '.$dayStart->getContent());
    $checkIn = $this->postJson('/api/v1/worker/attendance/check-in', ['latitude' => 27.7172, 'longitude' => 85.3240]);
    expect($checkIn->status())->toBeIn([403, 422], 'attendance/check-in must be blocked for unapproved worker, got '.$checkIn->status().' '.$checkIn->getContent());
    $online = $this->postJson('/api/v1/worker/availability/online');
    expect($online->status())->toBeIn([403, 422], 'availability/online must be blocked for unapproved worker, got '.$online->status());
    // status endpoint still pollable
    $this->getJson('/api/v1/worker/profile/status')->assertOk()->assertJsonPath('data.approval_status', 'pending');
});

test('step 8: attendance-rules accept stamps accepted_at; PATCH availability persists instant_enabled flag in response', function () {
    [$user] = wfApprovedWorker('+9779800888017');
    Sanctum::actingAs($user);
    $this->postJson('/api/v1/worker/attendance-rules/accept')->assertOk()->assertJsonStructure(['data' => ['accepted_at']]);
    $user->unsetRelation('workerProfile');
    $this->getJson('/api/v1/worker/attendance-rules')->assertOk()->assertJsonPath('data.accepted_at', fn ($v) => $v !== null);
    // PDF step 8: PATCH availability edits weekly availability - instant_enabled must persist and be reflected by GET
    $this->patchJson('/api/v1/worker/availability', ['instant_enabled' => true])->assertOk()->assertJsonPath('data.instant_enabled', true);
    $user->unsetRelation('workerProfile');
    $this->getJson('/api/v1/worker/availability')->assertOk()->assertJsonPath('data.instant_enabled', true);
});

test('step 9: check-in outside work area rejected; offline works', function () {
    $zone = wfZone();
    [$user] = wfApprovedWorker('+9779800888018', $zone);
    Sanctum::actingAs($user);
    $this->postJson('/api/v1/worker/attendance/check-in', ['latitude' => 28.2096, 'longitude' => 83.9856])
        ->assertUnprocessable()->assertJsonValidationErrors(['latitude']);
    $this->postJson('/api/v1/worker/attendance/check-in', ['latitude' => 27.7172, 'longitude' => 85.3240])->assertOk();
    $user->unsetRelation('workerProfile');
    $this->postJson('/api/v1/worker/availability/offline')->assertOk()->assertJsonPath('data.availability_status', 'offline');
    expect($user->workerProfile->fresh()->availability_status)->toBe(WorkerAvailabilityStatus::Offline);
});

test('step 10: offer decline without accept removes it from offers', function () {
    Queue::fake();
    $zone = wfZone();
    [$user, $profile] = wfApprovedWorker('+9779800888019', $zone);
    $service = wfService();
    [$customer, $booking, $offer] = wfBookingFor($profile, $service);
    Sanctum::actingAs($user);
    $this->postJson("/api/v1/worker/offers/{$offer->id}/decline", ['reason' => 'Too far'])->assertOk();
    $this->getJson('/api/v1/worker/offers')->assertOk()->assertJsonCount(0, 'data');
    $this->postJson("/api/v1/worker/offers/{$offer->id}/accept")->assertUnprocessable();
});

test('step 11: release and no-show on assigned booking; eta validation', function () {
    Queue::fake();
    $zone = wfZone();
    [$user, $profile] = wfApprovedWorker('+9779800888020', $zone);
    $service = wfService();
    [$customer, $booking, $offer] = wfBookingFor($profile, $service);
    Sanctum::actingAs($user);
    $this->postJson("/api/v1/worker/offers/{$offer->id}/accept")->assertOk();
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/eta", [])->assertUnprocessable()->assertJsonValidationErrors(['eta_minutes']);
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/eta", ['eta_minutes' => 20])->assertOk();
    // no-show only reports (no status change in impl); release requires Assigned/Arrived - Accepted may 422
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/no-show")->assertOk();
    expect($booking->fresh()->no_show_reported_at)->not->toBeNull();
});

test('step 11b: release returns booking to searching', function () {
    Queue::fake();
    $zone = wfZone();
    [$user, $profile] = wfApprovedWorker('+9779800888021', $zone);
    $service = wfService();
    [$customer, $booking, $offer] = wfBookingFor($profile, $service);
    // force Assigned state (arrangement): accept sets Assigned per state machine
    Sanctum::actingAs($user);
    $this->postJson("/api/v1/worker/offers/{$offer->id}/accept")->assertOk();
    $booking->fresh()->update(['status' => BookingStatus::Assigned]);
    $r = $this->postJson("/api/v1/worker/bookings/{$booking->id}/release", ['reason' => 'Vehicle issue']);
    $r->assertOk()->assertJsonPath('data.status', 'searching');
});

test('step 13: attendance appeal, shifts check-in/out, time-off CRUD', function () {
    [$user, $profile] = wfApprovedWorker('+9779800888022');
    Sanctum::actingAs($user);
    $shift = WorkerShift::query()->create([
        'worker_profile_id' => $profile->id,
        'shift_date' => now()->toDateString(),
        'scheduled_start_at' => now()->startOfDay()->addHours(8),
        'scheduled_end_at' => now()->startOfDay()->addHours(20),
        'status' => ShiftStatus::Scheduled,
    ]);
    $this->postJson("/api/v1/worker/attendance/{$shift->id}/appeal", ['appeal_reason' => 'GPS failed'])->assertOk()
        ->assertJsonPath('data.appeal_status', 'pending');
    $this->getJson('/api/v1/worker/shifts')->assertOk()->assertJsonPath('data.0.id', $shift->id);
    $this->postJson("/api/v1/worker/shifts/{$shift->id}/check-in", ['latitude' => 27.7172, 'longitude' => 85.324])->assertOk();
    $this->postJson("/api/v1/worker/shifts/{$shift->id}/check-out", ['latitude' => 27.7172, 'longitude' => 85.324])->assertOk();
    $this->postJson('/api/v1/worker/time-off', [
        'start_date' => now()->addWeek()->toDateString(),
        'end_date' => now()->addWeek()->addDay()->toDateString(),
        'reason' => 'Family trip',
    ])->assertCreated();
    $this->getJson('/api/v1/worker/time-off')->assertOk();
});

test('step 14: monthly and tax-certificate statements return PDF; payout detail 404', function () {
    [$user] = wfApprovedWorker('+9779800888023');
    Sanctum::actingAs($user);
    $this->getJson('/api/v1/worker/payouts/999999')->assertNotFound();
    // PDF step 14: GET statements/monthly and statements/tax-certificate are distinct routes (not {date})
    $monthly = $this->getJson('/api/v1/worker/statements/monthly?month='.now()->format('Y-m'));
    expect($monthly->status())->toBe(200, 'monthly statement expected 200 PDF, got '.$monthly->status().' '.substr($monthly->getContent(), 0, 300));
    $tax = $this->getJson('/api/v1/worker/statements/tax-certificate?year='.now()->format('Y'));
    expect($tax->status())->toBe(200, 'tax certificate expected 200 PDF, got '.$tax->status().' '.substr($tax->getContent(), 0, 300));
    $this->getJson('/api/v1/worker/statements/'.now()->toDateString())->assertOk();
});

test('step 15: performance, bonus-progress, red-cards, ratings, regulars', function () {
    [$user] = wfApprovedWorker('+9779800888025');
    Sanctum::actingAs($user);
    $this->getJson('/api/v1/worker/performance')->assertOk()->assertJsonStructure(['data' => ['rating_average', 'rating_count']]);
    $this->getJson('/api/v1/worker/bonus-progress')->assertOk()->assertJsonStructure(['data' => ['plan_name', 'full_shifts_completed', 'required_full_shifts']]);
    $this->getJson('/api/v1/worker/red-cards')->assertOk()->assertJsonPath('data.count', 0);
    $this->getJson('/api/v1/worker/ratings')->assertOk()->assertJsonStructure(['data' => ['rating_average', 'monthly_breakdown', 'reviews']]);
    $this->getJson('/api/v1/worker/regulars')->assertOk()->assertJsonPath('data.regulars', []);
});

test('step 16: SOS, issue show/reply, account delete', function () {
    $zone = wfZone();
    [$user, $profile] = wfApprovedWorker('+9779800888024', $zone);
    $service = wfService();
    [$customer, $booking, $offer] = wfBookingFor($profile, $service);
    $issue = BookingIssue::query()->create([
        'issue_number' => 'ISS-WF-1',
        'booking_id' => $booking->id,
        'reported_by_user_id' => $customer->id,
        'worker_profile_id' => $profile->id,
        'category' => 'quality',
        'severity' => BookingIssueSeverity::Medium ?? 'medium',
        'status' => BookingIssueStatus::Open ?? 'open',
        'title' => 'Late arrival',
        'description' => 'Worker arrived late',
    ]);
    (new RoleAndPermissionSeeder)->run(); // arrangement: SOS queries admin.access permission
    Sanctum::actingAs($user);
    $this->postJson('/api/v1/worker/sos', [])->assertCreated()->assertJsonPath('data.status', 'open');
    $this->getJson("/api/v1/worker/issues/{$issue->id}")->assertOk();
    $this->postJson("/api/v1/worker/issues/{$issue->id}/reply", ['reply' => 'Apologies, traffic'])->assertOk()
        ->assertJsonPath('data.reply', 'Apologies, traffic');
    // arrangement: close out the fixture booking so account deletion is not blocked by active bookings
    $booking->update(['status' => BookingStatus::Completed]);
    $offer->update(['status' => BookingAssignmentStatus::Completed]);
    $this->deleteJson('/api/v1/worker/account', ['confirm' => 'DELETE'])->assertOk()
        ->assertJsonPath('data.deleted', true);
});

test('step 16b: unauthenticated worker endpoints return 401 envelope', function () {
    $this->getJson('/api/v1/worker/today')->assertUnauthorized()
        ->assertJsonStructure(['message', 'data', 'meta', 'errors']);
    $this->getJson('/api/v1/worker/offers')->assertUnauthorized();
});
