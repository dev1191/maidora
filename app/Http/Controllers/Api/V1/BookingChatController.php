<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Actions\SendBookingChatMessageAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingChatMessage;
use App\Domain\Booking\Models\BookingConversation;
use App\Domain\Worker\Models\WorkerProfile;
use App\Http\Requests\Api\V1\StoreBookingChatMessageRequest;
use App\Http\Resources\Api\V1\BookingChatMessageResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class BookingChatController extends ApiController
{
    public function show(Request $request, Booking $booking): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $conversation = $this->resolveConversation($user, $booking);

        return $this->success([
            'id' => $conversation->id,
            'booking_id' => $conversation->booking_id,
            'channel' => 'conversation.'.$conversation->id,
            'can_send_messages' => $conversation->canSendMessages(),
        ]);
    }

    public function indexMessages(Request $request, BookingConversation $conversation): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $this->authorizeParticipant($user, $conversation);

        $validated = $request->validate([
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
        ]);

        $paginator = $conversation->messages()
            ->latest('id')
            ->paginate((int) ($validated['per_page'] ?? 20));

        $messages = collect($paginator->items())
            ->map(fn (BookingChatMessage $message): array => (new BookingChatMessageResource($message))->resolve($request))
            ->values()
            ->all();

        return $this->success($messages, [
            'current_page' => $paginator->currentPage(),
            'last_page' => $paginator->lastPage(),
            'per_page' => $paginator->perPage(),
            'total' => $paginator->total(),
        ]);
    }

    public function storeMessage(
        StoreBookingChatMessageRequest $request,
        BookingConversation $conversation,
        SendBookingChatMessageAction $action,
    ): JsonResponse {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();
        $type = $validated['type'] ?? (
            isset($validated['attachments']) || isset($validated['images']) ? 'image' : 'text'
        );
        $message = $action->execute(
            conversation: $conversation,
            sender: $user,
            body: $validated['body'] ?? null,
            images: $validated['images'] ?? [],
            attachments: $validated['attachments'] ?? [],
            type: (string) $type,
        );

        return $this->success(
            [
                'id' => $message->id,
                'conversation_id' => $message->booking_conversation_id,
                'sender_id' => $message->sender_id,
                'sender_role' => $message->sender_role,
                'type' => $message->type,
                'body' => $message->body,
                'attachments' => collect($message->attachments ?? [])
                    ->values()
                    ->map(fn (array $attachment, int $index): array => [
                        'url' => route('api.v1.chat.messages.attachments.show', [
                            'message' => $message->id,
                            'attachment' => $index,
                        ]),
                        'mime_type' => $attachment['mime_type'],
                        'size' => $attachment['size'] ?? null,
                        'name' => $attachment['name'] ?? null,
                    ])
                    ->all(),
                'created_at' => $message->created_at?->toIso8601String(),
            ],
            status: 201,
            message: 'Message sent.',
        );
    }

    public function showAttachment(
        Request $request,
        BookingChatMessage $message,
        int $attachment,
    ): StreamedResponse {
        /** @var User $user */
        $user = $request->user();
        $conversation = $message->conversation;
        abort_unless($conversation !== null && $conversation->isParticipant($user), 404);

        $attachments = json_decode((string) $message->getRawOriginal('attachments'), true);
        $file = is_array($attachments) ? ($attachments[$attachment] ?? null) : null;

        abort_unless(is_array($file), 404);

        $path = $file['path'] ?? null;
        $mimeType = $file['mime_type'] ?? null;

        abort_unless(
            is_string($path) && is_string($mimeType) && Storage::disk('local')->exists($path),
            404,
        );

        return Storage::disk('local')->response($path, basename($path), [
            'Content-Type' => $mimeType,
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    private function resolveConversation(User $user, Booking $booking): BookingConversation
    {
        $activeAssignment = $booking->activeAssignment;

        if ($user->id === $booking->customer_id) {
            if ($booking->isChatWritable() && $activeAssignment !== null) {
                $conversation = BookingConversation::query()->firstOrCreate(
                    [
                        'booking_id' => $booking->id,
                        'worker_id' => $activeAssignment->worker_id,
                    ],
                    [
                        'customer_id' => $booking->customer_id,
                    ],
                );
            } else {
                $conversation = BookingConversation::query()
                    ->where('booking_id', $booking->id)
                    ->latest('id')
                    ->first();
            }
        } else {
            /** @var WorkerProfile|null $worker */
            $worker = $user->workerProfile;
            abort_unless($worker !== null, 404);

            $conversation = BookingConversation::query()
                ->where('booking_id', $booking->id)
                ->where('worker_id', $worker->id)
                ->first();

            if (
                $conversation === null
                && $booking->isChatWritable()
                && $activeAssignment?->worker_id === $worker->id
            ) {
                $conversation = BookingConversation::query()->firstOrCreate(
                    [
                        'booking_id' => $booking->id,
                        'worker_id' => $worker->id,
                    ],
                    [
                        'customer_id' => $booking->customer_id,
                    ],
                );
            }
        }

        abort_unless($conversation instanceof BookingConversation && $conversation->isParticipant($user), 404);

        return $conversation;
    }

    private function authorizeParticipant(User $user, BookingConversation $conversation): void
    {
        abort_unless($conversation->isParticipant($user), 404);
    }
}
