<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Identity\Models\UserDevice;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\AssignmentType;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\DevicePlatform;
use App\Enums\UserStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

test('customer can delete their account via api and tokens/devices are revoked', function () {
    $customer = User::factory()->create([
        'phone' => '+9779800009991',
        'email' => 'delete-customer@example.com',
    ]);
    CustomerProfile::factory()->create(['user_id' => $customer->id]);

    $customer->createToken('mobile-app');
    $device = UserDevice::query()->create([
        'user_id' => $customer->id,
        'platform' => DevicePlatform::Android,
        'push_token' => 'customer-delete-token',
        'push_token_hash' => hash('sha256', 'customer-delete-token'),
    ]);

    Sanctum::actingAs($customer);

    $this->deleteJson(route('api.v1.me.destroy'))
        ->assertOk()
        ->assertJsonPath('data.deleted', true)
        ->assertJsonPath('data.status', UserStatus::Deleted->value);

    $customer->refresh();

    expect($customer->status)->toBe(UserStatus::Deleted)
        ->and($customer->phone)->toBeNull()
        ->and($customer->email)->toBeNull()
        ->and($customer->tokens()->count())->toBe(0)
        ->and($device->fresh()->revoked_at)->not->toBeNull();
});

test('worker can delete their account via worker endpoint and profile goes offline', function () {
    $workerUser = User::factory()->create([
        'phone' => '+9779800009992',
        'email' => 'delete-worker@example.com',
    ]);
    $workerProfile = WorkerProfile::factory()->create([
        'user_id' => $workerUser->id,
        'availability_status' => WorkerAvailabilityStatus::Online,
    ]);

    $workerUser->createToken('worker-app');
    Sanctum::actingAs($workerUser);

    $this->deleteJson(route('api.v1.worker.account.destroy'))
        ->assertOk()
        ->assertJsonPath('data.deleted', true);

    expect($workerUser->fresh()->status)->toBe(UserStatus::Deleted)
        ->and($workerUser->tokens()->count())->toBe(0)
        ->and($workerProfile->fresh()->availability_status)->toBe(WorkerAvailabilityStatus::Offline);
});

test('customer or worker cannot delete account while an active booking exists', function () {
    $zone = ServiceZone::factory()->create(['active' => true]);
    $customer = User::factory()->create();
    CustomerProfile::factory()->create(['user_id' => $customer->id]);
    $address = UserAddress::factory()->create(['user_id' => $customer->id, 'zone_id' => $zone->id]);

    $workerUser = User::factory()->create();
    $workerProfile = WorkerProfile::factory()->create(['user_id' => $workerUser->id]);

    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'address_id' => $address->id,
        'zone_id' => $zone->id,
        'status' => BookingStatus::InProgress,
    ]);

    BookingAssignment::query()->create([
        'booking_id' => $booking->id,
        'worker_id' => $workerProfile->id,
        'status' => BookingAssignmentStatus::Accepted,
        'offer_round' => 1,
        'offer_token' => 'test-offer-token-1',
        'offered_at' => now(),
        'expires_at' => now()->addMinutes(10),
        'assigned_at' => now(),
        'assignment_type' => AssignmentType::Automatic,
    ]);

    Sanctum::actingAs($customer);
    $this->deleteJson(route('api.v1.me.destroy'))
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['account']);

    Sanctum::actingAs($workerUser);
    $this->deleteJson(route('api.v1.worker.account.destroy'))
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['account']);

    expect($customer->fresh()->status)->toBe(UserStatus::Active)
        ->and($workerUser->fresh()->status)->toBe(UserStatus::Active);
});
