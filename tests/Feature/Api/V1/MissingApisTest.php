use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Domain\Customer\Models\EmergencyContact;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Identity\Models\OtpChallenge;
use App\Domain\Notification\Contracts\OtpProvider;
use App\Enums\OtpPurpose;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ZoneWaitlist;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

use function Pest\Laravel\actingAs;

if (! function_exists('bindFakeOtpProvider')) {
    function bindFakeOtpProvider(): object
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

                return 'fake-ref-1';
            }
        };

        app()->instance(OtpProvider::class, $spy);

        return $spy;
    }
}

test('customer can join zone waitlist without authentication', function () {
    $response = $this->postJson('/api/v1/zones/waitlist', [
        'latitude' => 27.7172,
        'longitude' => 85.3240,
        'phone' => '+9779800000010',
        'pincode' => '446001',
    ]);

    $response->assertCreated()
        ->assertJsonPath('data.joined', true);

    expect(ZoneWaitlist::query()->count())->toBe(1);
    expect(ZoneWaitlist::first()->latitude)->toBe(27.7172);
    expect(ZoneWaitlist::first()->longitude)->toBe(85.3240);
    expect(ZoneWaitlist::first()->phone)->toBe('+9779800000010');
    expect(ZoneWaitlist::first()->pincode)->toBe('446001');
    expect(ZoneWaitlist::first()->user_id)->toBeNull();
});

test('zone waitlist requires latitude and longitude', function () {
    $this->postJson('/api/v1/zones/waitlist', [
        'phone' => '+9779800000010',
    ])->assertUnprocessable()->assertJsonValidationErrors(['latitude', 'longitude']);
});

test('authenticated customer can join zone waitlist with user_id attached', function () {
    $customer = User::factory()->phoneOnly()->create();
    Sanctum::actingAs($customer);

    $this->postJson('/api/v1/zones/waitlist', [
        'latitude' => 27.7172,
        'longitude' => 85.3240,
        'phone' => '+9779800000010',
    ])->assertCreated();

    expect(ZoneWaitlist::first()->user_id)->toBe($customer->id);
});

test('customer can email invoice for their booking', function () {
    Mail::fake();

    $customer = User::factory()->create([
        'email' => 'customer@example.com',
        'phone' => '+9779800001000',
    ]);
    $customer->createToken('app');
    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'booking_number' => 'BK-2026-0001',
        'status' => 'completed',
    ]);

    actingAs($customer)
        ->postJson("/api/v1/bookings/{$booking->id}/invoice/email")
        ->assertOk()
        ->assertJsonPath('data.sent_to', $customer->email);
});

test('customer cannot email invoice for another customer booking', function () {
    $customer1 = User::factory()->create([
        'email' => 'customer1@example.com',
    ]);
    $customer1->createToken('app');
    $customer2 = User::factory()->create([
        'email' => 'customer2@example.com',
    ]);
    $customer2->createToken('app');

    $booking = Booking::factory()->create([
        'customer_id' => $customer1->id,
        'booking_number' => 'BK-2026-0002',
    ]);

    actingAs($customer2)
        ->postJson("/api/v1/bookings/{$booking->id}/invoice/email")
        ->assertForbidden();
});

test('customer can share their booking', function () {
    $customer = User::factory()->create([
        'email' => 'customer@example.com',
    ]);
    $customer->createToken('app');
    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'booking_number' => 'BK-2026-0003',
    ]);

    $response = actingAs($customer)
        ->postJson("/api/v1/bookings/{$booking->id}/share")
        ->assertCreated()
        ->assertJsonStructure(['data' => ['url', 'expires_at', 'message']]);

    expect($response->json('data.message'))->toContain('Share this link');
});

test('customer can list their emergency contacts', function () {
    $customer = User::factory()->phoneOnly()->create();
    $customer->createToken('app');

    EmergencyContact::query()->create([
        'user_id' => $customer->id,
        'name' => 'Contact 1',
        'phone' => '+9779800000001',
        'relationship' => 'Friend',
        'is_primary' => true,
    ]);
    EmergencyContact::query()->create([
        'user_id' => $customer->id,
        'name' => 'Contact 2',
        'phone' => '+9779800000002',
        'relationship' => 'Family',
        'is_primary' => false,
    ]);

    $response = actingAs($customer)
        ->getJson('/api/v1/me/emergency-contacts')
        ->assertOk();

    expect($response->json('data'))->toHaveCount(2);
});

test('customer can add an emergency contact', function () {
    $customer = User::factory()->phoneOnly()->create();
    $customer->createToken('app');

    $response = actingAs($customer)
        ->postJson('/api/v1/me/emergency-contacts', [
            'name' => 'Ramesh Sharma',
            'phone' => '+9779800000020',
            'relationship' => 'Brother',
            'is_primary' => true,
        ])
        ->assertCreated();

    expect($customer->emergencyContacts()->count())->toBe(1);
});

test('customer can update their emergency contact', function () {
    $customer = User::factory()->phoneOnly()->create();
    $customer->createToken('app');

    $contact = EmergencyContact::query()->create([
        'user_id' => $customer->id,
        'name' => 'Old Name',
        'phone' => '+9779800000001',
        'relationship' => 'Friend',
    ]);

    actingAs($customer)
        ->patchJson("/api/v1/me/emergency-contacts/{$contact->id}", [
            'name' => 'New Name',
        ])
        ->assertOk()
        ->assertJsonPath('data.name', 'New Name');

    expect($contact->fresh()->name)->toBe('New Name');
});

test('customer cannot update another customer emergency contact', function () {
    $customer1 = User::factory()->phoneOnly()->create();
    $customer1->createToken('app');
    $customer2 = User::factory()->phoneOnly()->create();
    $customer2->createToken('app');

    $contact = EmergencyContact::query()->create([
        'user_id' => $customer1->id,
        'name' => 'Contact 1',
        'phone' => '+9779800000001',
        'relationship' => 'Friend',
    ]);

    actingAs($customer2)
        ->patchJson("/api/v1/me/emergency-contacts/{$contact->id}", [
            'name' => 'Hacked',
        ])
        ->assertForbidden();
});

test('customer can delete their emergency contact', function () {
    $customer = User::factory()->phoneOnly()->create();
    $customer->createToken('app');

    $contact = EmergencyContact::query()->create([
        'user_id' => $customer->id,
        'name' => 'Contact 1',
        'phone' => '+9779800000001',
        'relationship' => 'Friend',
    ]);

    actingAs($customer)
        ->deleteJson("/api/v1/me/emergency-contacts/{$contact->id}")
        ->assertOk()
        ->assertJsonPath('data.message', 'Emergency contact deleted successfully.');

    expect($customer->emergencyContacts()->count())->toBe(0);
});

test('worker can request start code refresh for their booking', function () {
    $workerUser = User::factory()->phoneOnly()->create();
    $workerUser->createToken('app');

    $workerProfile = WorkerProfile::factory()->create([
        'user_id' => $workerUser->id,
    ]);

    $customer = User::factory()->phoneOnly()->create();
    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'booking_number' => 'BK-2026-0004',
        'status' => 'accepted',
    ]);

    BookingAssignment::query()->create([
        'booking_id' => $booking->id,
        'worker_id' => $workerProfile->id,
        'status' => 'accepted',
        'offer_token' => 'test-token-123',
        'offered_at' => now(),
        'expires_at' => now()->addMinutes(10),
    ]);

    $response = actingAs($workerUser)
        ->postJson("/api/v1/worker/bookings/{$booking->id}/start-code/refresh")
        ->assertOk()
        ->assertJsonStructure(['data' => ['requested_at']]);

    expect(
        BookingStatusHistory::query()
            ->where('booking_id', $booking->id)
            ->where('reason_code', 'start_code_refresh_requested')
            ->count()
    )->toBe(1);
});

test('customer cannot access worker start code refresh endpoint', function () {
    $customer = User::factory()->phoneOnly()->create();
    $customer->createToken('app');

    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'booking_number' => 'BK-2026-0005',
    ]);

    // Customer accessing worker-only route should get 404 (booking not found via worker scope)
    actingAs($customer)
        ->postJson("/api/v1/worker/bookings/{$booking->id}/start-code/refresh")
        ->assertStatus(404);
});

test('worker cannot login via customer app (app_type=customer)', function () {
    $spy = bindFakeOtpProvider();

    // Create a worker account via worker registration
    $workerUser = User::factory()->phoneOnly()->create([
        'phone' => '+9779800000200',
        'app_type' => 'worker',
    ]);
    $workerProfile = \App\Domain\Worker\Models\WorkerProfile::factory()->create([
        'user_id' => $workerUser->id,
    ]);

    // Request OTP for worker's phone
    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800000200',
        'purpose' => 'login',
    ])->assertStatus(202);

    $challenge = OtpChallenge::query()->where('phone', '+9779800000200')->latest('id')->first();

    // Worker tries to login via customer app (app_type=customer)
    $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800000200',
        'code' => $spy->lastCode,
        'purpose' => 'login',
        'app_type' => 'customer',
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['phone']);
});

test('customer cannot login via worker app (app_type=worker)', function () {
    $spy = bindFakeOtpProvider();

    // Create a customer account via customer registration
    $customerUser = User::factory()->phoneOnly()->create([
        'phone' => '+9779800000300',
        'app_type' => 'customer',
    ]);

    // Request OTP for customer's phone
    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800000300',
        'purpose' => 'login',
    ])->assertStatus(202);

    $challenge = OtpChallenge::query()->where('phone', '+9779800000300')->latest('id')->first();

    // Customer tries to login via worker app (app_type=worker)
    $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800000300',
        'code' => $spy->lastCode,
        'purpose' => 'login',
        'app_type' => 'worker',
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['phone']);
});

test('worker can login via worker app (app_type=worker)', function () {
    $spy = bindFakeOtpProvider();

    // Create a worker account via worker registration
    $workerUser = User::factory()->phoneOnly()->create([
        'phone' => '+9779800000400',
        'app_type' => 'worker',
    ]);
    $workerProfile = \App\Domain\Worker\Models\WorkerProfile::factory()->create([
        'user_id' => $workerUser->id,
    ]);

    // Request OTP for worker's phone
    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800000400',
        'purpose' => 'login',
    ])->assertStatus(202);

    $challenge = OtpChallenge::query()->where('phone', '+9779800000400')->latest('id')->first();

    // Worker logs in via worker app (app_type=worker)
    $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800000400',
        'code' => $spy->lastCode,
        'purpose' => 'login',
        'app_type' => 'worker',
    ])
        ->assertOk()
        ->assertJsonPath('data.is_new_user', false);
});

test('customer can login via customer app (app_type=customer)', function () {
    $spy = bindFakeOtpProvider();

    // Create a customer account via customer registration
    $customerUser = User::factory()->phoneOnly()->create([
        'phone' => '+9779800000500',
        'app_type' => 'customer',
    ]);

    // Request OTP for customer's phone
    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800000500',
        'purpose' => 'login',
    ])->assertStatus(202);

    $challenge = OtpChallenge::query()->where('phone', '+9779800000500')->latest('id')->first();

    // Customer logs in via customer app (app_type=customer)
    $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800000500',
        'code' => $spy->lastCode,
        'purpose' => 'login',
        'app_type' => 'customer',
    ])
        ->assertOk()
        ->assertJsonPath('data.is_new_user', false);
});
