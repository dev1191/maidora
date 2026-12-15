<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingChatMessage;
use App\Domain\Booking\Models\BookingConversation;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Events\BookingChatMessageSent;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Broadcast;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Laravel\Sanctum\Sanctum;

/**
 * @return array{booking: Booking, customer: User, worker: WorkerProfile, workerUser: User, assignment: BookingAssignment}
 */
function createBookingChatFixture(): array
{
    $customer = User::factory()->phoneOnly()->create();
    $workerUser = User::factory()->phoneOnly()->create();
    $worker = WorkerProfile::factory()->for($workerUser, 'user')->approved()->create();
    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'status' => BookingStatus::Assigned,
    ]);
    $assignment = BookingAssignment::query()->create([
        'booking_id' => $booking->id,
        'worker_id' => $worker->id,
        'status' => BookingAssignmentStatus::Assigned,
        'offer_token' => Str::random(64),
        'offered_at' => now(),
        'expires_at' => now()->addMinutes(10),
        'assigned_at' => now(),
    ]);

    return compact('booking', 'customer', 'worker', 'workerUser', 'assignment');
}

/**
 * @param  array{booking: Booking, customer: User, worker: WorkerProfile}  $fixture
 */
function createBookingChatConversation(array $fixture): BookingConversation
{
    return BookingConversation::factory()->create([
        'booking_id' => $fixture['booking']->id,
        'customer_id' => $fixture['customer']->id,
        'worker_id' => $fixture['worker']->id,
    ]);
}

it('returns 401 when no authenticated user opens a booking chat', function () {
    $fixture = createBookingChatFixture();

    $this->getJson(route('api.v1.bookings.chat.show', $fixture['booking']))
        ->assertUnauthorized();
});

it('creates one conversation shared by the booking customer and assigned worker', function () {
    $fixture = createBookingChatFixture();

    Sanctum::actingAs($fixture['customer']);
    $customerResponse = $this->getJson(route('api.v1.bookings.chat.show', $fixture['booking']))
        ->assertOk()
        ->assertJsonPath('data.can_send_messages', true);

    Sanctum::actingAs($fixture['workerUser']);
    $workerResponse = $this->getJson(route('api.v1.bookings.chat.show', $fixture['booking']))
        ->assertOk()
        ->assertJsonPath('data.id', $customerResponse->json('data.id'));

    expect(BookingConversation::query()->count())->toBe(1);
});

it('returns 404 when a nonparticipant opens a booking chat', function () {
    $fixture = createBookingChatFixture();
    $otherUser = User::factory()->phoneOnly()->create();

    Sanctum::actingAs($otherUser);

    $this->getJson(route('api.v1.bookings.chat.show', $fixture['booking']))
        ->assertNotFound();
});

it('returns conversation messages newest first to participants', function () {
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);
    BookingChatMessage::factory()->create([
        'booking_conversation_id' => $conversation->id,
        'sender_id' => $fixture['customer']->id,
        'body' => 'First message',
    ]);
    BookingChatMessage::factory()->create([
        'booking_conversation_id' => $conversation->id,
        'sender_id' => $fixture['workerUser']->id,
        'sender_role' => 'worker',
        'body' => 'Latest message',
    ]);

    Sanctum::actingAs($fixture['customer']);

    $this->getJson(route('api.v1.conversations.messages.index', $conversation))
        ->assertOk()
        ->assertJsonPath('data.0.body', 'Latest message')
        ->assertJsonPath('data.1.body', 'First message')
        ->assertJsonPath('meta.total', 2);
});

it('creates and broadcasts a customer message while the booking is active', function () {
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);
    Event::fake([BookingChatMessageSent::class]);

    Sanctum::actingAs($fixture['customer']);

    $response = $this->postJson(route('api.v1.conversations.messages.store', $conversation), [
        'body' => 'I am on my way home.',
    ])
        ->assertCreated()
        ->assertJsonStructure(['data' => ['id', 'conversation_id', 'sender_id', 'sender_role', 'type', 'body', 'attachments', 'created_at']])
        ->assertJsonPath('data.sender_role', 'customer')
        ->assertJsonPath('data.body', 'I am on my way home.');

    $this->assertDatabaseHas('booking_chat_messages', [
        'id' => $response->json('data.id'),
        'booking_conversation_id' => $conversation->id,
        'sender_id' => $fixture['customer']->id,
        'sender_role' => 'customer',
        'body' => 'I am on my way home.',
    ]);
    Event::assertDispatched(BookingChatMessageSent::class);
});

it('allows the assigned worker to send messages', function () {
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);

    Sanctum::actingAs($fixture['workerUser']);

    $response = $this->postJson(route('api.v1.conversations.messages.store', $conversation), [
        'body' => 'I have arrived.',
    ])->assertCreated();

    $this->assertDatabaseHas('booking_chat_messages', [
        'id' => $response->json('data.id'),
        'sender_id' => $fixture['workerUser']->id,
        'sender_role' => 'worker',
        'body' => 'I have arrived.',
    ]);
});

it('stores image attachments privately and serves them only to conversation participants', function () {
    Storage::fake('local');
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);

    Sanctum::actingAs($fixture['customer']);

    $response = $this->postJson(route('api.v1.conversations.messages.store', $conversation), [
        'images' => [UploadedFile::fake()->image('room.jpg')],
    ])
        ->assertCreated()
        ->assertJsonPath('data.attachments.0.mime_type', 'image/jpeg');

    $message = BookingChatMessage::query()->findOrFail($response->json('data.id'));
    $path = $message->attachments[0]['path'];
    Storage::disk('local')->assertExists($path);

    $this->getJson(route('api.v1.chat.messages.attachments.show', [
        'message' => $message,
        'attachment' => 0,
    ]))
        ->assertOk()
        ->assertHeader('X-Content-Type-Options', 'nosniff');

    Sanctum::actingAs(User::factory()->phoneOnly()->create());

    $this->getJson(route('api.v1.chat.messages.attachments.show', [
        'message' => $message,
        'attachment' => 0,
    ]))->assertNotFound();
});

it('returns not found for malformed private attachment metadata', function () {
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);
    $message = BookingChatMessage::factory()->create([
        'booking_conversation_id' => $conversation->id,
        'sender_id' => $fixture['customer']->id,
        'sender_role' => 'customer',
        'attachments' => ['invalid'],
    ]);

    Sanctum::actingAs($fixture['customer']);

    $this->getJson(route('api.v1.chat.messages.attachments.show', [
        'message' => $message,
        'attachment' => 0,
    ]))->assertNotFound();
});

it('rejects invalid and oversized chat images', function (string $uploadType) {
    Storage::fake('local');
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);
    $image = $uploadType === 'non-image'
        ? UploadedFile::fake()->create('document.pdf', 100, 'application/pdf')
        : UploadedFile::fake()->image('large.png')->size(10241);

    Sanctum::actingAs($fixture['customer']);

    $this->postJson(route('api.v1.conversations.messages.store', $conversation), [
        'images' => [$image],
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['images.0']);

    $this->assertDatabaseCount('booking_chat_messages', 0);
    expect(Storage::disk('local')->allFiles())->toBe([]);
})->with([
    'non-image' => 'non-image',
    'oversized' => 'oversized',
]);

it('rejects images larger than 10MB', function () {
    Storage::fake('local');
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);

    Sanctum::actingAs($fixture['customer']);

    $this->postJson(route('api.v1.conversations.messages.store', $conversation), [
        'images' => [UploadedFile::fake()->image('huge.png')->size(10241)],
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['images.0']);

    $this->assertDatabaseCount('booking_chat_messages', 0);
    expect(Storage::disk('local')->allFiles())->toBe([]);
});

it('stores PDF file attachments and serves them to participants', function () {
    Storage::fake('local');
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);

    Sanctum::actingAs($fixture['customer']);

    $response = $this->postJson(route('api.v1.conversations.messages.store', $conversation), [
        'type' => 'file',
        'body' => 'Please see the attached invoice.',
        'attachments' => [UploadedFile::fake()->create('invoice.pdf', 100, 'application/pdf')],
    ])
        ->assertCreated()
        ->assertJsonPath('data.type', 'file')
        ->assertJsonPath('data.attachments.0.mime_type', 'application/pdf')
        ->assertJsonPath('data.attachments.0.name', 'invoice.pdf');

    $message = BookingChatMessage::query()->findOrFail($response->json('data.id'));
    $this->getJson(route('api.v1.chat.messages.attachments.show', [
        'message' => $message,
        'attachment' => 0,
    ]))->assertOk();
});

it('rejects invalid attachment MIME types', function () {
    Storage::fake('local');
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);

    Sanctum::actingAs($fixture['customer']);

    $this->postJson(route('api.v1.conversations.messages.store', $conversation), [
        'type' => 'file',
        'body' => 'Not a valid file.',
        'attachments' => [UploadedFile::fake()->create('script.exe', 100, 'application/x-msdownload')],
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['attachments.0']);

    $this->assertDatabaseCount('booking_chat_messages', 0);
});

it('rejects invalid type values', function () {
    Storage::fake('local');
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);

    Sanctum::actingAs($fixture['customer']);

    $this->postJson(route('api.v1.conversations.messages.store', $conversation), [
        'type' => 'audio',
        'body' => 'Invalid type.',
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['type']);

    $this->assertDatabaseCount('booking_chat_messages', 0);
});

it('rejects more than 5 attachments in one message', function () {
    Storage::fake('local');
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);

    Sanctum::actingAs($fixture['customer']);

    $files = [];
    for ($i = 0; $i < 6; $i++) {
        $files[] = UploadedFile::fake()->image("file{$i}.jpg");
    }

    $this->postJson(route('api.v1.conversations.messages.store', $conversation), [
        'images' => $files,
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['images']);

    $this->assertDatabaseCount('booking_chat_messages', 0);
});

it('rejects messages without text or images', function () {
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);

    Sanctum::actingAs($fixture['customer']);

    $this->postJson(route('api.v1.conversations.messages.store', $conversation), [])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['body']);

    $this->assertDatabaseCount('booking_chat_messages', 0);
});

it('keeps existing conversations readable but read-only after terminal booking statuses', function (BookingStatus $status) {
    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);
    $fixture['booking']->update(['status' => $status]);
    $fixture['assignment']->update([
        'status' => $status === BookingStatus::Completed
            ? BookingAssignmentStatus::Completed
            : BookingAssignmentStatus::Cancelled,
    ]);

    Sanctum::actingAs($fixture['customer']);

    $this->getJson(route('api.v1.bookings.chat.show', $fixture['booking']))
        ->assertOk()
        ->assertJsonPath('data.can_send_messages', false);

    $this->postJson(route('api.v1.conversations.messages.store', $conversation), [
        'body' => 'This should not be sent.',
    ])->assertForbidden();

    $this->assertDatabaseCount('booking_chat_messages', 0);
})->with([
    'completed' => BookingStatus::Completed,
    'cancelled' => BookingStatus::Cancelled,
]);

it('creates a separate conversation when a booking is reassigned to another worker', function () {
    $fixture = createBookingChatFixture();
    $oldConversation = createBookingChatConversation($fixture);
    BookingChatMessage::factory()->create([
        'booking_conversation_id' => $oldConversation->id,
        'sender_id' => $fixture['customer']->id,
        'body' => 'Private history with the previous worker.',
    ]);

    $newWorkerUser = User::factory()->phoneOnly()->create();
    $newWorker = WorkerProfile::factory()->for($newWorkerUser, 'user')->approved()->create();
    $fixture['assignment']->update(['status' => BookingAssignmentStatus::Cancelled]);
    BookingAssignment::query()->create([
        'booking_id' => $fixture['booking']->id,
        'worker_id' => $newWorker->id,
        'status' => BookingAssignmentStatus::Assigned,
        'offer_token' => Str::random(64),
        'offered_at' => now(),
        'expires_at' => now()->addMinutes(10),
        'assigned_at' => now(),
    ]);

    Sanctum::actingAs($newWorkerUser);

    $response = $this->getJson(route('api.v1.bookings.chat.show', $fixture['booking']))
        ->assertOk();

    expect($response->json('data.id'))->not->toBe($oldConversation->id);
    expect(BookingConversation::query()->count())->toBe(2);

    $this->getJson(route('api.v1.conversations.messages.index', $oldConversation))
        ->assertNotFound();
});

it('authorizes private chat channels through Sanctum for participants only', function () {
    config([
        'broadcasting.default' => 'reverb',
        'broadcasting.connections.reverb.key' => 'test-key',
        'broadcasting.connections.reverb.secret' => 'test-secret',
        'broadcasting.connections.reverb.app_id' => 'test-app',
    ]);
    Broadcast::forgetDrivers();
    require base_path('routes/channels.php');

    $fixture = createBookingChatFixture();
    $conversation = createBookingChatConversation($fixture);
    $channel = 'private-conversation.'.$conversation->id;

    Sanctum::actingAs($fixture['customer']);

    $this->postJson('/api/broadcasting/auth', [
        'socket_id' => '123.456',
        'channel_name' => $channel,
    ])
        ->assertOk()
        ->assertJsonStructure(['auth']);

    Sanctum::actingAs(createStaffUser());

    $this->postJson('/api/broadcasting/auth', [
        'socket_id' => '123.456',
        'channel_name' => $channel,
    ])->assertForbidden();
});
