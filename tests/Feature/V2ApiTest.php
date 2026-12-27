<?php

declare(strict_types=1);

use App\Domain\Customer\Models\UserAddress;
use App\Domain\Worker\Models\WorkerProfile;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

it('serves v2 customer home and instant quote endpoints', function (): void {
    $customer = User::factory()->create();
    Sanctum::actingAs($customer);

    $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonStructure([
            'data' => ['active_visit', 'upcoming_visit', 'pack_visits_left', 'used_up_pack', 'help_now_eta_minutes'],
        ]);

    $this->getJson('/api/v1/instant/quote')
        ->assertOk()
        ->assertJsonStructure([
            'data' => ['eta_minutes', 'options'],
        ]);
});

it('updates customer address home profile', function (): void {
    $customer = User::factory()->create();
    $address = UserAddress::factory()->create(['user_id' => $customer->id]);
    Sanctum::actingAs($customer);

    $this->patchJson("/api/v1/addresses/{$address->id}/home-profile", [
        'rooms' => 3,
        'pets' => false,
        'notes' => 'Ring bell twice',
    ])
        ->assertOk()
        ->assertJsonPath('data.home_profile.rooms', 3);
});

it('serves v2 worker availability, today, check-in, plan, and leave endpoints', function (): void {
    $user = User::factory()->create();
    WorkerProfile::factory()->approved()->create(['user_id' => $user->id]);
    Sanctum::actingAs($user);

    $this->getJson('/api/v1/worker/availability')->assertOk();
    $this->getJson('/api/v1/worker/today')->assertOk();
    $this->postJson('/api/v1/worker/attendance/check-in')->assertOk();
    $this->getJson('/api/v1/worker/plan')->assertOk();
    $this->getJson('/api/v1/worker/attendance-rules')->assertOk();

    $leaveDate = now()->addDays(2)->toDateString();
    $createRes = $this->postJson('/api/v1/worker/leave', [
        'leave_date' => $leaveDate,
        'reason' => 'Family event',
    ])->assertCreated();

    $leaveId = $createRes->json('data.id');
    $this->getJson('/api/v1/worker/leave')->assertOk();
    $this->deleteJson("/api/v1/worker/leave/{$leaveId}")->assertOk();

    $this->getJson('/api/v1/worker/plans')->assertOk();
    $this->postJson('/api/v1/worker/attendance-rules/accept')->assertOk();
    $this->getJson('/api/v1/worker/attendance')->assertOk();
    $this->getJson('/api/v1/worker/ratings')->assertOk();
    $this->getJson('/api/v1/worker/regulars')->assertOk();
});

it('serves v2 customer starter pack and favorite worker next slots', function (): void {
    $customer = User::factory()->create();
    Sanctum::actingAs($customer);

    $this->getJson('/api/v1/offers/starter-pack')->assertOk();
    $this->getJson('/api/v1/favorites/workers/next-slots')->assertOk();
});

it('returns 404 for retired v1 catalog and worker pause endpoints', function (): void {
    $user = User::factory()->create();
    WorkerProfile::factory()->create(['user_id' => $user->id]);
    Sanctum::actingAs($user);

    $this->getJson('/api/v1/catalog/categories')->assertNotFound();
    $this->getJson('/api/v1/catalog/services')->assertNotFound();
    $this->postJson('/api/v1/worker/availability/pause')->assertNotFound();
});
