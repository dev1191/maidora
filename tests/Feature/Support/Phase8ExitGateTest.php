<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Support\Models\BookingIssue;
use App\Domain\Support\Models\SupportTicket;
use App\Domain\Support\Models\SupportTicketMessage;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\AssignmentType;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingIssueStatus;
use App\Enums\BookingStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use App\Support\LoggingContext;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Laravel\Sanctum\Sanctum;
use Spatie\Permission\Models\Permission;

uses(RefreshDatabase::class);

beforeEach(function (): void {
    foreach (PermissionCatalog::allPermissions() as $permission) {
        Permission::findOrCreate($permission, 'web');
    }
});

it('submits customer reviews once per completed booking and updates worker rating aggregates', function (): void {
    $customer = User::factory()->create();
    $worker = WorkerProfile::factory()->create([
        'rating_average' => '0.00',
        'rating_count' => 0,
    ]);

    $booking1 = Booking::factory()->create([
        'customer_id' => $customer->id,
        'status' => BookingStatus::Completed,
    ]);
    BookingAssignment::query()->create([
        'booking_id' => $booking1->id,
        'worker_id' => $worker->id,
        'assignment_type' => AssignmentType::Automatic,
        'offer_token' => (string) Str::uuid(),
        'offered_at' => now(),
        'expires_at' => now()->addMinutes(5),
        'status' => BookingAssignmentStatus::Completed,
        'assigned_at' => now()->subHour(),
    ]);

    $booking2 = Booking::factory()->create([
        'customer_id' => $customer->id,
        'status' => BookingStatus::Completed,
    ]);
    BookingAssignment::query()->create([
        'booking_id' => $booking2->id,
        'worker_id' => $worker->id,
        'assignment_type' => AssignmentType::Automatic,
        'offer_token' => (string) Str::uuid(),
        'offered_at' => now(),
        'expires_at' => now()->addMinutes(5),
        'status' => BookingAssignmentStatus::Completed,
        'assigned_at' => now()->subMinutes(30),
    ]);

    Sanctum::actingAs($customer);

    $this->postJson("/api/v1/bookings/{$booking1->id}/rating", [
        'rating' => 5,
        'comment' => 'Spotless work!',
        'tags' => ['punctual', 'thorough'],
    ])->assertCreated();

    expect($worker->fresh()->rating_count)->toBe(1)
        ->and((float) $worker->fresh()->rating_average)->toBe(5.0);

    // Duplicate review on same booking rejected
    $this->postJson("/api/v1/bookings/{$booking1->id}/rating", [
        'rating' => 3,
    ])->assertUnprocessable();

    $this->postJson("/api/v1/bookings/{$booking2->id}/rating", [
        'rating' => 4,
    ])->assertCreated();

    expect($worker->fresh()->rating_count)->toBe(2)
        ->and((float) $worker->fresh()->rating_average)->toBe(4.5);
});

it('allows the assigned worker to rate the customer once', function (): void {
    $customer = User::factory()->create();
    $worker = WorkerProfile::factory()->approved()->create();

    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'status' => BookingStatus::Completed,
    ]);
    BookingAssignment::query()->create([
        'booking_id' => $booking->id,
        'worker_id' => $worker->id,
        'assignment_type' => AssignmentType::Automatic,
        'offer_token' => (string) Str::uuid(),
        'offered_at' => now(),
        'expires_at' => now()->addMinutes(5),
        'status' => BookingAssignmentStatus::Completed,
        'assigned_at' => now()->subHour(),
    ]);

    Sanctum::actingAs($worker->user);

    $this->postJson("/api/v1/worker/bookings/{$booking->id}/rating", [
        'rating' => 5,
        'comment' => 'Clear instructions',
        'tags' => ['clear_instructions', 'safe_environment'],
    ])->assertCreated();

    $this->postJson("/api/v1/worker/bookings/{$booking->id}/rating", [
        'rating' => 3,
    ])->assertUnprocessable();

    $otherBooking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'status' => BookingStatus::Completed,
    ]);
    $this->postJson("/api/v1/worker/bookings/{$otherBooking->id}/rating", [
        'rating' => 4,
    ])->assertForbidden();
});

it('never leaks staff internal notes to customer or worker APIs and supports issue resolution', function (): void {
    $customer = User::factory()->create();
    $staff = User::factory()->create(['email_verified_at' => now()]);
    $staff->givePermissionTo(['admin.access', 'issues.manage']);

    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'status' => BookingStatus::Completed,
    ]);

    Sanctum::actingAs($customer);
    $issueResp = $this->postJson("/api/v1/bookings/{$booking->id}/issues", [
        'category' => 'quality',
        'severity' => 'high',
        'title' => 'Missed kitchen counter',
        'description' => 'Kitchen counter was not wiped.',
    ])->assertCreated();

    $ticketId = $issueResp->json('data.ticket_id');
    $issueId = $issueResp->json('data.id');

    // Staff posts an internal note AND a public reply
    $this->actingAs($staff)
        ->post("/admin/support-tickets/{$ticketId}/reply", [
            'body' => 'INTERNAL: Worker warned for checklist skip.',
            'is_internal_note' => true,
        ])
        ->assertRedirect();

    $this->actingAs($staff)
        ->post("/admin/support-tickets/{$ticketId}/reply", [
            'body' => 'We are reviewing your report and will follow up shortly.',
            'is_internal_note' => false,
        ])
        ->assertRedirect();

    // Customer API must NEVER see internal note
    Sanctum::actingAs($customer);
    $ticketResponse = $this->getJson("/api/v1/support/tickets/{$ticketId}")
        ->assertOk()
        ->assertHeader('X-Request-Id');

    $bodies = collect($ticketResponse->json('data.messages'))->pluck('body')->all();
    expect($bodies)->toContain('Kitchen counter was not wiped.')
        ->toContain('We are reviewing your report and will follow up shortly.')
        ->not->toContain('INTERNAL: Worker warned for checklist skip.');

    // Even if a customer sends is_internal_note=true, it is forced false
    $this->postJson("/api/v1/support/tickets/{$ticketId}/messages", [
        'body' => 'Thanks for checking!',
        'is_internal_note' => true,
    ])->assertCreated();

    $latestMessage = SupportTicketMessage::query()
        ->where('support_ticket_id', $ticketId)
        ->latest('id')
        ->firstOrFail();
    expect($latestMessage->is_internal_note)->toBeFalse();

    // Staff resolves issue
    $this->actingAs($staff)
        ->post("/admin/issues/{$issueId}/resolve", [
            'status' => BookingIssueStatus::Resolved->value,
            'resolution_notes' => 'Issued courtesy credit.',
        ])
        ->assertRedirect();

    expect(BookingIssue::query()->findOrFail($issueId)->status)->toBe(BookingIssueStatus::Resolved)
        ->and(SupportTicket::query()->findOrFail($ticketId)->closed_at)->not->toBeNull();
});

it('redacts sensitive PII/OTPs in structured logging context and renders admin issues and dashboard KPIs', function (): void {
    $redacted = LoggingContext::redact([
        'booking_id' => 42,
        'otp' => '123456',
        'phone' => '+9779800000001',
        'nested' => ['token' => 'secret-abc', 'zone_id' => 1],
    ]);

    expect($redacted['booking_id'])->toBe(42)
        ->and($redacted['otp'])->toBe('[REDACTED]')
        ->and($redacted['phone'])->toBe('[REDACTED]')
        ->and($redacted['nested']['token'])->toBe('[REDACTED]')
        ->and($redacted['nested']['zone_id'])->toBe(1);

    $admin = User::factory()->create(['email_verified_at' => now()]);
    $admin->givePermissionTo(['admin.access', 'dashboard.view', 'issues.manage']);

    WorkerProfile::factory()->create(['availability_status' => WorkerAvailabilityStatus::Online]);
    $searching = Booking::factory()->create(['status' => BookingStatus::Searching]);
    BookingAssignment::query()->create([
        'booking_id' => $searching->id,
        'worker_id' => WorkerProfile::factory()->create()->id,
        'assignment_type' => AssignmentType::Automatic,
        'offer_token' => (string) Str::uuid(),
        'offered_at' => now(),
        'expires_at' => now()->addMinutes(5),
        'status' => BookingAssignmentStatus::Assigned,
        'assigned_at' => now(),
    ]);

    $this->actingAs($admin)
        ->get('/admin/dashboard')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('admin/dashboard/index')
            ->has('metrics.bookingsToday')
            ->has('metrics.searchingCount')
            ->has('metrics.assignmentLatencyMedianSeconds')
            ->has('metrics.assignmentLatencyP95Seconds')
            ->has('metrics.fulfilmentRatePercent')
            ->has('metrics.workersOnlineCount')
            ->has('metrics.workersIdleCount')
            ->has('metrics.workersBusyCount')
            ->has('metrics.openComplaintsCount')
        );

    $this->actingAs($admin)->get('/admin/issues')->assertOk();
});

it('includes customer and worker reply history in admin support tickets', function (): void {
    $customer = User::factory()->create();
    $staff = User::factory()->create(['email_verified_at' => now()]);
    $staff->givePermissionTo(['admin.access', 'issues.manage']);

    Sanctum::actingAs($customer);
    $ticketId = $this->postJson('/api/v1/support/tickets', [
        'subject' => 'payment issue',
        'category' => 'payment',
        'description' => 'payment not confirmed but amount is deducted',
    ])->assertCreated()->json('data.id');

    $this->postJson("/api/v1/support/tickets/{$ticketId}/messages", [
        'body' => 'Any update on my refund?',
    ])->assertCreated();

    $this->actingAs($staff)
        ->get('/admin/issues')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('admin/issues/index')
            ->has('supportTickets.0.messages', 2)
            ->where('supportTickets.0.messages.0.sender_role', 'customer')
            ->where('supportTickets.0.messages.0.body', 'payment not confirmed but amount is deducted')
            ->where('supportTickets.0.messages.1.sender_role', 'customer')
            ->where('supportTickets.0.messages.1.body', 'Any update on my refund?')
            ->where('supportTickets.0.messages.0.sender_avatar', null)
            ->where('supportTickets.0.assignee_avatar', null)
        );
});
