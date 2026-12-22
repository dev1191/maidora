<?php

declare(strict_types=1);

use App\Domain\Booking\Models\Booking;
use App\Domain\Content\Models\Blog;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Payment\Models\Payment;
use App\Domain\Support\Models\BookingIssue;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingStatus;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

it('does not expose sensitive payment fields to unauthenticated requests', function (): void {
    $booking = Booking::factory()->create();
    $payment = Payment::query()->create([
        'payment_reference' => 'PAY-SEC-001',
        'booking_id' => $booking->id,
        'customer_id' => $booking->customer_id,
        'payment_method' => 'stripe',
        'provider' => 'stripe',
        'provider_order_id' => 'cs_test_secret_123',
        'amount' => 199.00,
        'refunded_amount' => 0.00,
        'currency' => 'INR',
        'status' => 'pending',
    ]);

    $response = $this->getJson("/api/v1/payments/{$payment->id}")
        ->assertOk()
        ->assertJsonStructure([
            'data' => ['id', 'status'],
        ]);

    expect($response->json('data'))
        ->not->toHaveKey('attempts')
        ->not->toHaveKey('refunds')
        ->not->toHaveKey('amount')
        ->not->toHaveKey('provider_order_id')
        ->not->toHaveKey('payment_reference')
        ->not->toHaveKey('booking_id');
});

it('forbids unassigned workers from releasing or updating someone else booking', function (): void {
    $workerUser = User::factory()->create();
    WorkerProfile::factory()->create(['user_id' => $workerUser->id]);
    Sanctum::actingAs($workerUser);

    $booking = Booking::factory()->create(['status' => BookingStatus::Assigned]);

    $this->postJson("/api/v1/worker/bookings/{$booking->id}/release")->assertForbidden();
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/eta", ['eta_minutes' => 10])->assertForbidden();
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/no-show")->assertForbidden();
});

it('forbids unauthorized workers from viewing or replying to another worker issue', function (): void {
    $workerUser = User::factory()->create();
    WorkerProfile::factory()->create(['user_id' => $workerUser->id]);

    $otherWorker = WorkerProfile::factory()->create();
    $booking = Booking::factory()->create();
    $issue = BookingIssue::query()->create([
        'issue_number' => 'ISS-SEC-001',
        'booking_id' => $booking->id,
        'reported_by_user_id' => $booking->customer_id,
        'worker_profile_id' => $otherWorker->id,
        'category' => 'quality',
        'severity' => 'low',
        'status' => 'open',
        'title' => 'Test issue',
        'description' => 'Private issue details',
    ]);

    Sanctum::actingAs($workerUser);

    $this->getJson("/api/v1/worker/issues/{$issue->id}")->assertForbidden();
    $this->postJson("/api/v1/worker/issues/{$issue->id}/reply", ['reply' => 'Hello'])->assertForbidden();
});

it('forbids unsigned requests to admin export download route', function (): void {
    $staff = createStaffUser(PermissionCatalog::ROLE_SUPER_ADMIN);
    $this->actingAs($staff);

    $this->get(route('admin.exports.download', ['filename' => 'customers-20261221-000000.xlsx']))
        ->assertForbidden();
});

it('strips script tags and inline event handlers when saving blog content', function (): void {
    $staff = createStaffUser(PermissionCatalog::ROLE_SUPER_ADMIN);
    $this->actingAs($staff);

    $this->post(route('admin.blogs.store'), [
        'title' => 'Safe Blog Post',
        'slug' => 'safe-blog-post-sec',
        'excerpt' => 'Excerpt',
        'content' => '<p>Hello</p><script>alert(1)</script><img src="x" onerror="alert(2)">',
        'status' => 'published',
    ])->assertRedirect();

    $blog = Blog::query()->where('slug', 'safe-blog-post-sec')->firstOrFail();

    expect($blog->content)
        ->toContain('<p>Hello</p>')
        ->not->toContain('<script')
        ->not->toContain('onerror');
});
