<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Support\Actions\ReplySupportTicketAction;
use App\Domain\Support\Models\SupportTicket;
use App\Domain\Support\Models\SupportTicketMessage;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SupportTicketController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $tickets = SupportTicket::query()
            ->where('user_id', $user->id)
            ->latest('id')
            ->limit(30)
            ->get()
            ->map(fn (SupportTicket $ticket): array => [
                'id' => $ticket->id,
                'ticket_number' => $ticket->ticket_number,
                'booking_id' => $ticket->booking_id,
                'subject' => $ticket->subject,
                'category' => $ticket->category,
                'priority' => $ticket->priority->value,
                'status' => $ticket->status->value,
                'last_reply_at' => $ticket->last_reply_at?->toIso8601String(),
            ]);

        return $this->success($tickets);
    }

    public function show(Request $request, SupportTicket $ticket): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        if ($ticket->user_id !== $user->id) {
            abort(403, 'You do not have access to this support ticket.');
        }

        // Security invariant: only load publicMessages (is_internal_note = false).
        $ticket->load(['publicMessages' => fn ($query) => $query->orderBy('id')]);

        return $this->success([
            'id' => $ticket->id,
            'ticket_number' => $ticket->ticket_number,
            'booking_id' => $ticket->booking_id,
            'subject' => $ticket->subject,
            'category' => $ticket->category,
            'priority' => $ticket->priority->value,
            'status' => $ticket->status->value,
            'messages' => $ticket->publicMessages
                ->map(fn (SupportTicketMessage $message): array => [
                    'id' => $message->id,
                    'sender_role' => $message->sender_role,
                    'body' => $message->body,
                    'attachments' => $message->attachments ?? [],
                    'created_at' => $message->created_at?->toIso8601String(),
                ])
                ->values()
                ->all(),
        ]);
    }

    public function storeMessage(
        Request $request,
        SupportTicket $ticket,
        ReplySupportTicketAction $action,
    ): JsonResponse {
        /** @var User $user */
        $user = $request->user();

        if ($ticket->user_id !== $user->id) {
            abort(403, 'You do not have access to this support ticket.');
        }

        $validated = $request->validate([
            'body' => ['required', 'string', 'max:3000'],
            'attachments' => ['nullable', 'array', 'max:5'],
            'attachments.*' => ['string', 'max:255'],
        ]);

        $senderRole = $user->workerProfile !== null && $ticket->booking?->activeAssignment?->worker_id === $user->workerProfile->id
            ? 'worker'
            : 'customer';

        $message = $action->execute(
            ticket: $ticket,
            sender: $user,
            senderRole: $senderRole,
            body: $validated['body'],
            isInternalNote: false,
            attachments: $validated['attachments'] ?? null,
        );

        return $this->success([
            'id' => $message->id,
            'sender_role' => $message->sender_role,
            'body' => $message->body,
            'attachments' => $message->attachments ?? [],
            'created_at' => $message->created_at?->toIso8601String(),
        ], status: 201);
    }
}
