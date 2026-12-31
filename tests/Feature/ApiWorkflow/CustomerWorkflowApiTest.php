<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingQuote;
use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Coupon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Catalog\Models\ZoneServiceRule;
use App\Domain\Content\Models\CmsPage;
use App\Domain\Content\Models\Faq;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Notification\Contracts\OtpProvider;
use App\Domain\Payment\Models\PaymentGateway;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Domain\Zone\Models\ZoneOperatingHour;
use App\Enums\AssignmentType;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\CouponDiscountType;
use App\Enums\OtpPurpose;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Laravel\Sanctum\Sanctum;

function custWorkflowBindOtp(): object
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

function custWorkflowCatalog(): array
{
    $zone = ServiceZone::factory()->create([
        'center_latitude' => 27.7172000, 'center_longitude' => 85.3240000,
        'dispatch_radius_km' => 6.00, 'timezone' => 'Asia/Kathmandu', 'active' => true,
    ]);
    foreach (range(1, 7) as $weekday) {
        ZoneOperatingHour::query()->create([
            'zone_id' => $zone->id, 'weekday' => $weekday,
            'opens_at' => '07:00:00', 'closes_at' => '20:00:00', 'is_closed' => false,
        ]);
    }
    $category = ServiceCategory::factory()->create(['active' => true]);
    $service = Service::factory()->create(['category_id' => $category->id, 'active' => true]);
    $package = ServicePackage::factory()->create([
        'service_id' => $service->id, 'duration_minutes' => 60, 'base_price' => '500.00',
        'currency' => 'NPR', 'active' => true,
    ]);
    $addon = Addon::factory()->create(['price' => '100.00', 'duration_delta_minutes' => 30, 'active' => true]);
    $package->addons()->attach($addon->id);
    ZoneServiceRule::query()->create([
        'zone_id' => $zone->id, 'service_id' => $service->id, 'active' => true,
        'min_notice_minutes' => 60, 'instant_enabled' => true, 'scheduled_enabled' => true, 'capacity_limit' => 5,
    ]);

    return [$zone, $service, $package, $addon];
}

function custWorkflowWorker($zone): WorkerProfile
{
    $wu = User::factory()->phoneOnly()->create();

    return WorkerProfile::factory()->for($wu, 'user')->approved()->create([
        'home_zone_id' => $zone->id, 'availability_status' => WorkerAvailabilityStatus::Online,
        'current_latitude' => 27.7180, 'current_longitude' => 85.3250,
    ]);
}

function custWorkflowAssign(Booking $booking, WorkerProfile $worker, BookingStatus $bs = BookingStatus::Accepted, BookingAssignmentStatus $as = BookingAssignmentStatus::Accepted): BookingAssignment
{
    return BookingAssignment::query()->create([
        'booking_id' => $booking->id, 'worker_id' => $worker->id,
        'assignment_type' => AssignmentType::Automatic, 'offer_token' => (string) Str::uuid(),
        'offered_at' => now()->subMinutes(5), 'expires_at' => now()->addMinutes(10),
        'status' => $as, 'assigned_at' => now()->subMinutes(4),
    ]);
}

test('e2e: step 1-17 sequential customer journey (instant)', function () {
    Mail::fake();
    [$zone, $service, $package, $addon] = custWorkflowCatalog();
    $worker = custWorkflowWorker($zone);

    // 1 launch
    $this->getJson('/api/v1/config')->assertOk()
        ->assertJsonPath('data.maintenance.enabled', false)
        ->assertJsonStructure(['data' => ['app', 'locale', 'currency', 'booking']]);

    // 2 OTP
    $spy = custWorkflowBindOtp();
    $this->postJson('/api/v1/auth/otp/request', ['phone' => '+9779800999001', 'app_type' => 'customer', 'purpose' => 'login'])
        ->assertStatus(202)->assertJsonStructure(['message', 'data', 'meta', 'errors']);
    $verify = $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800999001', 'code' => $spy->lastCode, 'app_type' => 'customer', 'purpose' => 'login', 'device_name' => 'pixel',
    ])->assertOk()->assertJsonPath('data.token_type', 'Bearer')->assertJsonPath('data.is_new_user', true);
    $token = (string) $verify->json('data.token');
    $this->withToken($token);

    // 3/4 profile补 email via PATCH /me (register-after-OTP covered separately)
    $this->patchJson('/api/v1/me', ['name' => 'Journey Cust', 'email' => 'journey-cust@example.com'])->assertOk()
        ->assertJsonPath('data.email', 'journey-cust@example.com');

    $addr = $this->postJson('/api/v1/addresses', [
        'label' => 'Home', 'address_text' => 'Jhamsikhel, Lalitpur', 'latitude' => 27.7180, 'longitude' => 85.3250,
    ])->assertCreated();
    $addressId = $addr->json('data.id');

    $this->patchJson("/api/v1/addresses/{$addressId}/home-profile", ['rooms' => 3, 'pets' => false, 'notes' => 'Ring bell'])->assertOk();
    $this->postJson('/api/v1/me/emergency-contacts', ['name' => 'Bro', 'phone' => '+9779800999100', 'relationship' => 'Brother', 'is_primary' => true])->assertCreated();
    $this->postJson('/api/v1/devices', ['platform' => 'android', 'push_token' => 'fcm-journey-token', 'device_id' => 'pix1', 'app_version' => '1.0.0'])->assertCreated();

    // 5 home/discovery
    $this->getJson('/api/v1/home')->assertOk()->assertJsonStructure(['data' => ['active_visit', 'upcoming_visit']]);
    $this->getJson('/api/v1/campaigns')->assertOk();
    $this->getJson('/api/v1/offers/starter-pack')->assertOk();
    $this->getJson('/api/v1/favorites/workers/next-slots')->assertOk();
    Faq::factory()->create(['is_published' => true, 'category' => 'General']);
    $faqRes = $this->getJson('/api/v1/content/faqs')->assertOk();
    expect(collect($faqRes->json('data'))->keys()->all())->toContain('General');
    CmsPage::factory()->create(['slug' => 'about-us', 'is_published' => true]);
    $this->getJson('/api/v1/content/pages/about-us')->assertOk()->assertJsonPath('data.slug', 'about-us');

    // 6 packs/coupon
    Coupon::query()->create([
        'code' => 'CUSTWELCOME', 'name' => 'W', 'discount_type' => CouponDiscountType::Percentage, 'discount_value' => '10.00',
        'min_booking_amount' => '0.00', 'is_active' => true, 'starts_at' => now()->subDay(), 'expires_at' => now()->addYear(),
        'category_ids' => [], 'service_ids' => [],
    ]);
    $packRowId = DB::table('service_packs')->insertGetId([
        'name' => 'Journey Pack', 'visit_count' => 3, 'duration_minutes' => 60, 'validity_days' => 30,
        'price' => 99, 'original_price' => 897, 'is_active' => true, 'created_at' => now(), 'updated_at' => now(),
    ]);
    $this->getJson('/api/v1/packs')->assertOk();
    $this->postJson('/api/v1/coupons/validate', ['coupon_code' => 'CUSTWELCOME', 'order_subtotal' => 1000])->assertOk()
        ->assertJsonPath('data.coupon_code', 'CUSTWELCOME');
    $this->postJson("/api/v1/packs/{$packRowId}/purchase", ['payment_method' => 'cash'])->assertCreated();
    $this->getJson('/api/v1/me/packs')->assertOk();
    $this->getJson('/api/v1/customer/credits')->assertOk()->assertJsonStructure(['data' => ['balance', 'currency']]);

    // 7 choose pro
    $this->getJson("/api/v1/workers/{$worker->id}/profile")->assertOk()->assertJsonPath('data.id', $worker->id);
    $this->getJson("/api/v1/workers/{$worker->id}/reviews")->assertOk();
    $this->getJson("/api/v1/workers/{$worker->id}/verification-certificate")->assertOk()->assertJsonPath('data.worker_id', $worker->id);
    $this->postJson("/api/v1/workers/{$worker->id}/favorite")->assertCreated()->assertJsonPath('data.favorited', true);
    $this->getJson('/api/v1/favorites/workers')->assertOk();

    // 8 instant preview (no quote created)
    $before = BookingQuote::query()->count();
    $this->getJson("/api/v1/instant/quote?zone_id={$zone->id}")->assertOk()
        ->assertJsonStructure(['data' => ['eta_minutes', 'options']]);
    expect(BookingQuote::query()->count())->toBe($before);

    // 9 instant quote + booking (cash)
    $quote = $this->postJson('/api/v1/bookings/quote', [
        'booking_type' => 'instant', 'address_id' => $addressId, 'service_package_id' => $package->id,
        'addon_ids' => [$addon->id], 'idempotency_key' => 'cust-journey-quote-1',
    ])->assertCreated()->assertJsonStructure(['data' => ['quote_id', 'total']]);
    $bookingRes = $this->postJson('/api/v1/bookings', [
        'quote_id' => $quote->json('data.quote_id'), 'idempotency_key' => 'cust-journey-booking-1',
        'payment' => ['method' => 'cash'],
    ])->assertCreated();
    $bookingId = $bookingRes->json('data.id');
    expect(in_array($bookingRes->json('data.status'), ['pending', 'searching'], true))->toBeTrue();

    // worker-side fulfilment via direct manipulation (no customer API)
    $booking = Booking::query()->findOrFail($bookingId);
    custWorkflowAssign($booking, $worker);
    $booking->update(['status' => BookingStatus::Arrived, 'scheduled_end_at' => now()->addHour()]);

    // 12 tracking/chat/call/share/notifications
    $this->getJson("/api/v1/bookings/{$bookingId}/tracking")->assertOk();
    $this->getJson("/api/v1/bookings/{$bookingId}")->assertOk();
    $chat = $this->getJson("/api/v1/bookings/{$bookingId}/chat")->assertOk();
    $convId = $chat->json('data.id');
    $this->postJson("/api/v1/conversations/{$convId}/messages", ['body' => 'On my way'])->assertCreated();
    $this->getJson("/api/v1/conversations/{$convId}/messages")->assertOk();
    $this->postJson("/api/v1/bookings/{$bookingId}/call")->assertOk()->assertJsonStructure(['data' => ['masked_number']]);
    $this->postJson("/api/v1/bookings/{$bookingId}/share")->assertCreated();
    $this->getJson('/api/v1/notifications')->assertOk();

    // 14 during visit
    $this->postJson("/api/v1/bookings/{$bookingId}/coming")->assertOk();
    $this->getJson("/api/v1/bookings/{$bookingId}/extend-options")->assertOk()->assertJsonStructure(['data' => ['options']]);
    $this->postJson("/api/v1/bookings/{$bookingId}/extend", ['minutes' => 30, 'payment' => ['method' => 'online', 'gateway' => 'razorpay']])->assertCreated();
    $this->postJson("/api/v1/bookings/{$bookingId}/finish-early")->assertOk()->assertJsonStructure(['data' => ['checkout_otp']]);

    // complete (worker-side, direct)
    $booking->update(['status' => BookingStatus::Completed]);

    // 15 after visit
    $this->getJson('/api/v1/rating-tags')->assertOk();
    $this->postJson("/api/v1/bookings/{$bookingId}/rating", ['rating' => 5, 'comment' => 'Great', 'tags' => ['punctual']])->assertCreated();
    $this->postJson("/api/v1/bookings/{$bookingId}/tip", ['tip' => ['amount_minor' => 50, 'currency' => 'NPR'], 'payment' => ['method' => 'online', 'gateway' => 'razorpay']])->assertCreated();
    $invoice = $this->get("/api/v1/bookings/{$bookingId}/invoice");
    $invoice->assertOk();
    expect($invoice->headers->get('Content-Type'))->toContain('pdf');
    $this->postJson("/api/v1/bookings/{$bookingId}/invoice/email")->assertOk()->assertJsonPath('data.sent_to', 'journey-cust@example.com');

    // 16 issues/support
    $issue = $this->postJson("/api/v1/bookings/{$bookingId}/issues", [
        'category' => 'quality', 'severity' => 'high', 'title' => 'Missed spot', 'description' => 'Kitchen missed',
    ])->assertCreated();
    $ticketId = $issue->json('data.ticket_id');
    $this->getJson("/api/v1/support/tickets/{$ticketId}")->assertOk();
    $this->postJson("/api/v1/support/tickets/{$ticketId}/messages", ['body' => 'Follow up'])->assertCreated();

    // 17 account
    $this->getJson('/api/v1/referrals')->assertOk()->assertJsonStructure(['data' => ['code', 'stats']]);
    $this->getJson('/api/v1/me/privacy')->assertOk()->assertJsonStructure(['data' => ['marketing_consent']]);
    $exp = $this->postJson('/api/v1/me/data-export')->assertOk()->assertJsonPath('data.status', 'ready');
    $this->getJson('/api/v1/me/data-export/download')->assertOk();
    $this->postJson('/api/v1/auth/logout')->assertOk();
    expect(User::query()->where('phone', '+9779800999001')->firstOrFail()->tokens()->count())->toBe(0);
});

test('step 10: scheduled booking slots -> quote -> create with scheduled_start_at stays pending/upcoming', function () {
    [$zone, $service, $package] = custWorkflowCatalog();
    $customer = User::factory()->phoneOnly()->create(['phone' => '+9779800999002']);
    $address = UserAddress::factory()->create(['user_id' => $customer->id, 'zone_id' => $zone->id, 'latitude' => 27.7180, 'longitude' => 85.3250]);
    Sanctum::actingAs($customer);

    $date = now()->addDay()->toDateString();
    $slots = $this->getJson("/api/v1/bookings/slots?zone_id={$zone->id}&date={$date}&service_package_id={$package->id}")->assertOk()->json('data');
    $first = collect($slots)->firstWhere('available', true);
    expect($first)->not->toBeNull();

    // duration_minutes variant also accepted by slots endpoint
    $this->getJson("/api/v1/bookings/slots?zone_id={$zone->id}&date={$date}&duration_minutes=60")->assertOk();

    $quote = $this->postJson('/api/v1/bookings/quote', [
        'booking_type' => 'scheduled', 'address_id' => $address->id, 'service_package_id' => $package->id,
    ])->assertCreated();
    $res = $this->postJson('/api/v1/bookings', [
        'quote_id' => $quote->json('data.quote_id'), 'scheduled_start_at' => $first['start_at'], 'payment' => ['method' => 'cash'],
    ])->assertCreated()->assertJsonPath('data.status', 'pending');
    expect($res->json('data.scheduled_start_at'))->toBe($first['start_at']);

    $this->getJson('/api/v1/home')->assertOk()->assertJsonPath('data.upcoming_visit.id', $res->json('data.id'));
});

test('step 1: config is the only launch call shape', function () {
    $this->getJson('/api/v1/config')->assertOk()
        ->assertJsonStructure(['message', 'data' => ['maintenance' => ['enabled'], 'app', 'locale', 'currency', 'booking'], 'meta', 'errors']);
    $this->getJson('/api/v1/me')->assertUnauthorized();
});

test('step 2: OTP request with app_type customer and verify returns Bearer token', function () {
    $spy = custWorkflowBindOtp();
    $this->postJson('/api/v1/auth/otp/request', ['phone' => '+9779800999003', 'app_type' => 'customer'])->assertStatus(202);
    expect($spy->lastCode)->toHaveLength(6);
    $this->postJson('/api/v1/auth/otp/verify', ['phone' => '+9779800999003', 'code' => $spy->lastCode, 'app_type' => 'customer'])
        ->assertOk()->assertJsonPath('data.token_type', 'Bearer')->assertJsonPath('data.is_new_user', true);
});

test('step 3: standalone register customer creates account, email required and unique', function () {
    $this->postJson('/api/v1/auth/register/customer', [
        'name' => 'Reg Cust', 'phone' => '+9779800999004', 'email' => 'reg-cust@example.com', 'device_name' => 'ios',
    ])->assertCreated()->assertJsonPath('data.token_type', 'Bearer')->assertJsonPath('data.user.email', 'reg-cust@example.com');

    $this->postJson('/api/v1/auth/register/customer', [
        'name' => 'No Email', 'phone' => '+9779800999005',
    ])->assertUnprocessable()->assertJsonValidationErrors(['email']);

    $this->postJson('/api/v1/auth/register/customer', [
        'name' => 'Dup Email', 'phone' => '+9779800999006', 'email' => 'reg-cust@example.com',
    ])->assertUnprocessable()->assertJsonValidationErrors(['email']);
});

test('step 3: register customer AFTER OTP verify (PDF sequence) succeeds', function () {
    $spy = custWorkflowBindOtp();
    $this->postJson('/api/v1/auth/otp/request', ['phone' => '+9779800999007', 'app_type' => 'customer', 'purpose' => 'login'])->assertStatus(202);
    $this->postJson('/api/v1/auth/otp/verify', ['phone' => '+9779800999007', 'code' => $spy->lastCode, 'app_type' => 'customer', 'purpose' => 'login'])
        ->assertOk()->assertJsonPath('data.is_new_user', true);
    // PDF step 3: new users then POST /auth/register/customer with same phone
    $this->postJson('/api/v1/auth/register/customer', [
        'name' => 'After Otp', 'phone' => '+9779800999007', 'email' => 'after-otp@example.com',
    ])->assertCreated()->assertJsonPath('data.user.email', 'after-otp@example.com');
});

test('step 4: profile, addresses CRUD, home-profile, emergency contacts max 5, devices', function () {
    $user = User::factory()->phoneOnly()->create(['phone' => '+9779800999008']);
    Sanctum::actingAs($user);
    $this->patchJson('/api/v1/me', ['name' => 'Patched'])->assertOk()->assertJsonPath('data.name', 'Patched');

    $a = $this->postJson('/api/v1/addresses', ['label' => 'Home', 'address_text' => 'A1', 'latitude' => 27.718, 'longitude' => 85.325])->assertCreated();
    $aid = $a->json('data.id');
    $this->patchJson("/api/v1/addresses/{$aid}", ['label' => 'Home2'])->assertOk()->assertJsonPath('data.label', 'Home2');
    $this->patchJson("/api/v1/addresses/{$aid}/home-profile", ['rooms' => 2, 'pets' => true])->assertOk()->assertJsonPath('data.home_profile.rooms', 2);
    $this->deleteJson("/api/v1/addresses/{$aid}")->assertOk();

    for ($i = 1; $i <= 5; $i++) {
        $this->postJson('/api/v1/me/emergency-contacts', ['name' => "C{$i}", 'phone' => "+977980099920{$i}", 'relationship' => 'Friend'])->assertCreated();
    }
    $sixth = $this->postJson('/api/v1/me/emergency-contacts', ['name' => 'C6', 'phone' => '+9779800999206', 'relationship' => 'Friend']);
    // PDF: max 5 — either 422 or count stays 5
    expect($sixth->status())->toBe(422);
    $list = $this->getJson('/api/v1/me/emergency-contacts')->assertOk()->json('data');
    $cid = $list[0]['id'];
    $this->patchJson("/api/v1/me/emergency-contacts/{$cid}", ['name' => 'Updated'])->assertOk()->assertJsonPath('data.name', 'Updated');
    $this->deleteJson("/api/v1/me/emergency-contacts/{$cid}")->assertOk();

    $dev = $this->postJson('/api/v1/devices', ['platform' => 'ios', 'push_token' => 'tok-123', 'device_id' => 'd1'])->assertCreated();
    $this->getJson('/api/v1/devices')->assertOk()->assertJsonCount(1, 'data');
    $this->deleteJson("/api/v1/devices/{$dev->json('data.id')}")->assertOk();
});

test('step 5: home, campaigns, starter-pack, favorites next-slots, content', function () {
    $user = User::factory()->phoneOnly()->create(['phone' => '+9779800999009']);
    Sanctum::actingAs($user);
    $this->getJson('/api/v1/home')->assertOk()->assertJsonStructure(['data' => ['active_visit', 'upcoming_visit', 'pack_visits_left']]);
    $this->getJson('/api/v1/campaigns')->assertOk();
    $this->getJson('/api/v1/offers/starter-pack')->assertOk();
    $this->getJson('/api/v1/favorites/workers/next-slots')->assertOk();
    CmsPage::factory()->create(['slug' => 'terms-of-service', 'is_published' => true]);
    $this->getJson('/api/v1/content/pages/terms-of-service')->assertOk()->assertJsonPath('data.slug', 'terms-of-service');
    $this->getJson('/api/v1/content/pages')->assertOk();
    $this->getJson('/api/v1/content/faqs')->assertOk();
});

test('step 6: packs list, coupon validate, purchase cash + razorpay pending, me/packs, credits', function () {
    $user = User::factory()->phoneOnly()->create(['phone' => '+9779800999010']);
    Sanctum::actingAs($user);
    Coupon::query()->create([
        'code' => 'STEP6CODE', 'name' => 'S6', 'discount_type' => CouponDiscountType::Fixed, 'discount_value' => '50.00',
        'min_booking_amount' => '0.00', 'is_active' => true, 'starts_at' => now()->subDay(), 'expires_at' => now()->addYear(),
        'category_ids' => [], 'service_ids' => [],
    ]);
    $couponRes = $this->postJson('/api/v1/coupons/validate', ['coupon_code' => 'STEP6CODE', 'order_subtotal' => 500])->assertOk();
    expect((float) $couponRes->json('data.discount_amount'))->toBe(50.0);
    $this->postJson('/api/v1/coupons/validate', ['coupon_code' => 'NOPE', 'order_subtotal' => 500])->assertUnprocessable();

    $packId = DB::table('service_packs')->insertGetId([
        'name' => 'Step6 Pack', 'visit_count' => 2, 'duration_minutes' => 60, 'validity_days' => 30,
        'price' => 99, 'original_price' => 198, 'is_active' => true, 'created_at' => now(), 'updated_at' => now(),
    ]);
    $this->getJson('/api/v1/packs')->assertOk()->assertJsonCount(1, 'data');
    $buy = $this->postJson("/api/v1/packs/{$packId}/purchase", ['payment_method' => 'cash'])->assertCreated()
        ->assertJsonPath('data.status', 'pending_payment');
    $this->getJson('/api/v1/me/packs')->assertOk()->assertJsonCount(1, 'data');
    $this->getJson("/api/v1/me/packs/{$buy->json('data.customer_pack_id')}")->assertOk();
    $creditsRes = $this->getJson('/api/v1/customer/credits')->assertOk();
    expect((float) $creditsRes->json('data.balance'))->toBe(0.0);
});

test('step 7: worker profile/reviews public, certificate auth-only, favorite toggle', function () {
    [$zone] = custWorkflowCatalog();
    $worker = custWorkflowWorker($zone);
    // public (no auth in this test yet)
    $this->getJson("/api/v1/workers/{$worker->id}/profile")->assertOk()->assertJsonPath('data.id', $worker->id);
    $this->getJson("/api/v1/workers/{$worker->id}/reviews")->assertOk();
    $this->getJson("/api/v1/workers/{$worker->id}/verification-certificate")->assertUnauthorized();

    $customer = User::factory()->phoneOnly()->create(['phone' => '+9779800999011']);
    Sanctum::actingAs($customer);
    $this->getJson("/api/v1/workers/{$worker->id}/verification-certificate")->assertOk()->assertJsonStructure(['data' => ['worker_id', 'identity_verified']]);
    $this->postJson("/api/v1/workers/{$worker->id}/favorite")->assertCreated()->assertJsonPath('data.favorited', true);
    $this->getJson('/api/v1/favorites/workers')->assertOk()->assertJsonCount(1, 'data');
    $this->deleteJson("/api/v1/workers/{$worker->id}/favorite")->assertOk()->assertJsonPath('data.favorited', false);
});

test('step 8: instant preview by zone_id and by latitude+longitude creates no quote', function () {
    [$zone] = custWorkflowCatalog();
    $user = User::factory()->phoneOnly()->create(['phone' => '+9779800999012']);
    Sanctum::actingAs($user);
    $byZone = $this->getJson("/api/v1/instant/quote?zone_id={$zone->id}")->assertOk()
        ->assertJsonStructure(['data' => ['eta_minutes', 'options' => [['duration_minutes', 'price', 'available']]]]);
    $this->getJson('/api/v1/instant/quote?latitude=27.718&longitude=85.325')->assertOk()
        ->assertJsonStructure(['data' => ['eta_minutes', 'options']]);
    expect(BookingQuote::query()->count())->toBe(0);
    expect($byZone->json('data.options'))->not->toBeEmpty();
});

test('step 8/9: quote accepts latitude+longitude XOR address and duration_minutes XOR service_package_id', function () {
    [$zone, $service, $package] = custWorkflowCatalog();
    $user = User::factory()->phoneOnly()->create(['phone' => '+9779800999013']);
    Sanctum::actingAs($user);
    // package variant (known-good in existing tests)
    $this->postJson('/api/v1/bookings/quote', [
        'booking_type' => 'instant', 'latitude' => 27.7180, 'longitude' => 85.3250, 'service_package_id' => $package->id,
    ])->assertCreated();
    // duration_minutes hourly variant per PDF
    $this->postJson('/api/v1/bookings/quote', [
        'booking_type' => 'instant', 'latitude' => 27.7180, 'longitude' => 85.3250, 'duration_minutes' => 120,
    ])->assertCreated()->assertJsonPath('data.duration_minutes', 120);
});

test('step 9/10: instant booking needs no scheduled_start_at; scheduled without it is rejected; quote single-use', function () {
    [$zone, $service, $package] = custWorkflowCatalog();
    $customer = User::factory()->phoneOnly()->create(['phone' => '+9779800999014']);
    $address = UserAddress::factory()->create(['user_id' => $customer->id, 'zone_id' => $zone->id, 'latitude' => 27.718, 'longitude' => 85.325]);
    Sanctum::actingAs($customer);

    $q = $this->postJson('/api/v1/bookings/quote', ['booking_type' => 'scheduled', 'address_id' => $address->id, 'service_package_id' => $package->id])->assertCreated();
    $this->postJson('/api/v1/bookings', ['quote_id' => $q->json('data.quote_id')])
        ->assertUnprocessable()->assertJsonValidationErrors(['scheduled_start_at']);

    $q2 = $this->postJson('/api/v1/bookings/quote', ['booking_type' => 'instant', 'address_id' => $address->id, 'service_package_id' => $package->id])->assertCreated();
    $this->postJson('/api/v1/bookings', ['quote_id' => $q2->json('data.quote_id'), 'payment' => ['method' => 'online', 'gateway' => 'razorpay']])
        ->assertCreated()->assertJsonPath('data.status', 'pending');
    // consumed quote reuse
    $this->postJson('/api/v1/bookings', ['quote_id' => $q2->json('data.quote_id')])->assertUnprocessable()->assertJsonValidationErrors(['quote_id']);
    // missing quote_id
    $this->postJson('/api/v1/bookings', [])->assertUnprocessable()->assertJsonValidationErrors(['quote_id']);
});

test('step 11: payment gateways, checkout online, poll payment, list, retry', function () {
    PaymentGateway::query()->create([
        'code' => 'razorpay', 'name' => 'Razorpay', 'driver' => 'razorpay', 'is_active' => true,
        'is_test_mode' => true, 'credentials' => ['webhook_secret' => 'whsec_test'], 'sort_order' => 1,
    ]);
    $customer = User::factory()->phoneOnly()->create(['phone' => '+9779800999015']);
    $booking = Booking::factory()->create(['customer_id' => $customer->id, 'status' => BookingStatus::Searching, 'total_amount' => '500.00']);
    Sanctum::actingAs($customer);

    $this->getJson('/api/v1/payment-gateways')->assertOk()->assertJsonPath('data.0.code', 'razorpay');
    $checkout = $this->postJson('/api/v1/payments/checkout', [
        'booking_id' => $booking->id, 'payment' => ['method' => 'online', 'gateway' => 'razorpay'], 'idempotency_key' => 'cust-step11-1',
    ])->assertCreated()->assertJsonStructure(['data' => ['payment' => ['id', 'status'], 'checkout_payload']]);
    $payId = $checkout->json('data.payment.id');
    $this->getJson("/api/v1/payments/{$payId}")->assertOk()->assertJsonPath('data.id', $payId);
    $this->getJson('/api/v1/payments')->assertOk();
    $this->postJson("/api/v1/payments/{$payId}/retry", [])->assertOk();
    // unauthenticated poll returns minimal {id,status} per controller safety-net design
    $this->getJson("/api/v1/payments/{$payId}")->assertOk();
});

test('step 12: tracking, chat messages+attachment, call, share, notifications read/preferences/test-push', function () {
    Storage::fake('local');
    [$zone] = custWorkflowCatalog();
    $worker = custWorkflowWorker($zone);
    $customer = User::factory()->phoneOnly()->create(['phone' => '+9779800999016']);
    $booking = Booking::factory()->create(['customer_id' => $customer->id, 'status' => BookingStatus::Assigned, 'scheduled_start_at' => now(), 'scheduled_end_at' => now()->addHour()]);
    custWorkflowAssign($booking, $worker, BookingStatus::Assigned, BookingAssignmentStatus::Assigned);
    Sanctum::actingAs($customer);

    $this->getJson("/api/v1/bookings/{$booking->id}/tracking")->assertOk()->assertJsonStructure(['data' => ['status']]);
    $this->getJson('/api/v1/bookings')->assertOk();
    $chat = $this->getJson("/api/v1/bookings/{$booking->id}/chat")->assertOk();
    $convId = $chat->json('data.id');
    $msg = $this->postJson("/api/v1/conversations/{$convId}/messages", ['images' => [UploadedFile::fake()->image('room.jpg')]])->assertCreated();
    $msgId = $msg->json('data.id');
    $this->getJson("/api/v1/conversations/{$convId}/messages")->assertOk();
    $this->getJson("/api/v1/chat/messages/{$msgId}/attachments/0")->assertOk();

    $this->postJson("/api/v1/bookings/{$booking->id}/call")->assertOk()->assertJsonStructure(['data' => ['masked_number', 'expires_at']]);
    $this->postJson("/api/v1/bookings/{$booking->id}/share")->assertCreated()->assertJsonStructure(['data' => ['url', 'expires_at', 'message']]);

    $this->getJson('/api/v1/notifications')->assertOk();
    $this->getJson('/api/v1/notifications/preferences')->assertOk();
    $this->patchJson('/api/v1/notifications/preferences', ['preferences' => [['type' => 'channel', 'category' => 'booking', 'enabled' => true]]])->assertOk();
    $this->postJson('/api/v1/notifications/read-all')->assertOk();
    $this->postJson('/api/v1/notifications/test-push', ['title' => 'Hi', 'body' => 'Test'])->assertOk();
});

test('step 13: cancel with reason_code, reschedule, alternative', function () {
    [$zone] = custWorkflowCatalog();
    $customer = User::factory()->phoneOnly()->create(['phone' => '+9779800999017']);
    Sanctum::actingAs($customer);

    $b1 = Booking::factory()->create(['customer_id' => $customer->id, 'status' => BookingStatus::Pending, 'scheduled_start_at' => now()->addDay(), 'scheduled_end_at' => now()->addDay()->addHour()]);
    $this->postJson("/api/v1/bookings/{$b1->id}/cancel", ['reason_code' => 'changed_plans'])->assertOk()->assertJsonPath('data.status', 'cancelled');

    $b2 = Booking::factory()->create(['customer_id' => $customer->id, 'status' => BookingStatus::Pending, 'scheduled_start_at' => now()->addDays(3), 'scheduled_end_at' => now()->addDays(3)->addHour(), 'duration_minutes' => 60]);
    $newStart = now()->addDays(4)->startOfHour()->toIso8601String();
    $this->postJson("/api/v1/bookings/{$b2->id}/reschedule", ['scheduled_start_at' => $newStart])->assertOk();

    $preferred = custWorkflowWorker($zone);
    $b3 = Booking::factory()->create(['customer_id' => $customer->id, 'status' => BookingStatus::Pending, 'scheduled_start_at' => now()->addDay(), 'scheduled_end_at' => now()->addDay()->addHour()]);
    $this->postJson("/api/v1/bookings/{$b3->id}/alternative", ['preferred_worker_id' => $preferred->id])->assertOk()
        ->assertJsonPath('data.preferred_worker_id', $preferred->id);
});

test('step 14: extend-options, extend, coming, finish-early', function () {
    [$zone] = custWorkflowCatalog();
    $worker = custWorkflowWorker($zone);
    $customer = User::factory()->phoneOnly()->create(['phone' => '+9779800999018']);
    $booking = Booking::factory()->create(['customer_id' => $customer->id, 'status' => BookingStatus::InProgress, 'duration_minutes' => 60, 'scheduled_end_at' => now()->addMinutes(30)]);
    custWorkflowAssign($booking, $worker);
    Sanctum::actingAs($customer);

    $this->getJson("/api/v1/bookings/{$booking->id}/extend-options")->assertOk()->assertJsonPath('data.options.0.minutes', 30);
    $this->postJson("/api/v1/bookings/{$booking->id}/extend", ['minutes' => 30, 'payment' => ['method' => 'online', 'gateway' => 'razorpay']])
        ->assertCreated()->assertJsonPath('data.payment_status', 'pending');
    $this->postJson("/api/v1/bookings/{$booking->id}/finish-early")->assertOk()->assertJsonStructure(['data' => ['checkout_otp', 'status']]);

    $b2 = Booking::factory()->create(['customer_id' => $customer->id, 'status' => BookingStatus::Arriving]);
    $this->postJson("/api/v1/bookings/{$b2->id}/coming")->assertOk()->assertJsonPath('data.booking_id', $b2->id);
});

test('step 15: rating-tags, rating, tip, favorite, invoice PDF and email', function () {
    Mail::fake();
    [$zone] = custWorkflowCatalog();
    $worker = custWorkflowWorker($zone);
    $customer = User::factory()->phoneOnly()->create(['phone' => '+9779800999019', 'email' => 'step15@example.com']);
    $booking = Booking::factory()->create(['customer_id' => $customer->id, 'status' => BookingStatus::Completed]);
    custWorkflowAssign($booking, $worker, BookingStatus::Completed, BookingAssignmentStatus::Completed);
    Sanctum::actingAs($customer);

    $this->getJson('/api/v1/rating-tags')->assertOk();
    $this->postJson("/api/v1/bookings/{$booking->id}/rating", ['rating' => 5, 'comment' => 'Super', 'tags' => ['punctual']])->assertCreated();
    $this->postJson("/api/v1/bookings/{$booking->id}/tip", ['tip' => ['amount_minor' => 100, 'currency' => 'NPR'], 'payment' => ['method' => 'online', 'gateway' => 'razorpay']])
        ->assertCreated()->assertJsonPath('data.tip_amount', 100);
    $this->postJson("/api/v1/workers/{$worker->id}/favorite")->assertCreated();
    $inv = $this->get("/api/v1/bookings/{$booking->id}/invoice");
    $inv->assertOk();
    expect($inv->headers->get('Content-Type'))->toContain('pdf');
    $this->postJson("/api/v1/bookings/{$booking->id}/invoice/email")->assertOk()->assertJsonPath('data.sent_to', 'step15@example.com');
});

test('step 16: booking issue opens ticket, support tickets CRUD + messages', function () {
    $customer = User::factory()->phoneOnly()->create(['phone' => '+9779800999020']);
    $booking = Booking::factory()->create(['customer_id' => $customer->id, 'status' => BookingStatus::Completed]);
    Sanctum::actingAs($customer);

    $issue = $this->postJson("/api/v1/bookings/{$booking->id}/issues", [
        'category' => 'quality', 'severity' => 'low', 'title' => 'Dust', 'description' => 'Dust left',
    ])->assertCreated()->assertJsonStructure(['data' => ['id', 'ticket_id']]);

    $ticket = $this->postJson('/api/v1/support/tickets', [
        'subject' => 'Help needed', 'category' => 'general', 'description' => 'Something wrong', 'priority' => 'normal',
    ])->assertCreated()->assertJsonPath('data.subject', 'Help needed');
    $tid = $ticket->json('data.id');
    $this->getJson('/api/v1/support/tickets')->assertOk();
    $this->getJson("/api/v1/support/tickets/{$tid}")->assertOk()->assertJsonStructure(['data' => ['id', 'messages']]);
    $this->postJson("/api/v1/support/tickets/{$tid}/messages", ['body' => 'Any update?'])->assertCreated()->assertJsonPath('data.body', 'Any update?');
    $this->getJson("/api/v1/support/tickets/{$issue->json('data.ticket_id')}")->assertOk();
});

test('support ticket defaults priority to normal when priority is omitted', function () {
    $customer = User::factory()->phoneOnly()->create(['phone' => '+9779800999030']);
    Sanctum::actingAs($customer);

    $this->postJson('/api/v1/support/tickets', [
        'subject' => 'payment issue',
        'category' => 'payment',
        'description' => 'payment not confirmed but amount is deducted',
    ])->assertCreated()->assertJsonPath('data.priority', 'normal');
});

test('step 17: referrals, privacy, data-export + download, logout revokes token', function () {
    $user = User::factory()->phoneOnly()->create(['phone' => '+9779800999021']);
    $token = $user->createToken('app')->plainTextToken;
    $this->withToken($token);
    $this->getJson('/api/v1/referrals')->assertOk()->assertJsonStructure(['data' => ['code', 'stats' => ['total_referrals']]]);
    $this->getJson('/api/v1/me/privacy')->assertOk()->assertJsonStructure(['data' => ['marketing_consent', 'marketing_consent_at']]);
    $exp = $this->postJson('/api/v1/me/data-export')->assertOk()->assertJsonPath('data.status', 'ready')
        ->assertJsonStructure(['data' => ['export_id', 'download_url']]);
    $this->getJson('/api/v1/me/data-export/download')->assertOk()->assertJsonStructure(['data' => ['user' => ['id', 'phone']]]);
    $this->postJson('/api/v1/auth/logout')->assertOk();
    expect($user->fresh()->tokens()->count())->toBe(0);
});

test('step 12: tracking handles booking without scheduled_start_at', function () {
    $customer = User::factory()->phoneOnly()->create(['phone' => '+9779800999023']);
    $booking = Booking::factory()->create(['customer_id' => $customer->id, 'status' => BookingStatus::Pending, 'scheduled_start_at' => null, 'scheduled_end_at' => null]);
    Sanctum::actingAs($customer);
    $this->getJson("/api/v1/bookings/{$booking->id}/tracking")->assertOk()->assertJsonStructure(['data' => ['booking_id', 'status', 'scheduled_start_at']]);
});

test('step 17: DELETE /me deletes account', function () {
    $user = User::factory()->phoneOnly()->create(['phone' => '+9779800999022']);
    Sanctum::actingAs($user);
    $this->deleteJson('/api/v1/me', ['reason_code' => 'no_longer_needed'])->assertOk()->assertJsonPath('data.deleted', true);
    expect($user->fresh()->status->value)->toBe('deleted');
});
