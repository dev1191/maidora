<?php

namespace App\Domain\Support\Actions;

use App\Domain\Support\Models\SupportTicket;
use App\Domain\Support\Models\SupportTicketMessage;
use App\Enums\SupportTicketStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class ReplySupportTicketAction
{
    /**
     * @param  array<int, string>|null  $attachments
     */
    public function execute(
        SupportTicket $ticket,
        User $sender,
        string $senderRole,
        string $body,
        bool $isInternalNote = false,
        ?array $attachments = null,
    ): SupportTicketMessage {
        // Security invariant: only staff may create internal notes.
        $internal = $senderRole === 'staff' ? $isInternalNote : false;

        return DB::transaction(function () use ($ticket, $sender, $senderRole, $body, $internal, $attachments): SupportTicketMessage {
            $message = SupportTicketMessage::query()->create([
                'support_ticket_id' => $ticket->id,
                'sender_id' => $sender->id,
                'sender_role' => $senderRole,
                'body' => $body,
                'is_internal_note' => $internal,
                'attachments' => $attachments,
            ]);

            if (! $internal) {
                $nextStatus = $senderRole === 'staff'
                    ? SupportTicketStatus::WaitingCustomer
                    : SupportTicketStatus::InProgress;

                $ticket->update([
                    'status' => $nextStatus,
                    'last_reply_at' => now(),
                ]);
            }

            return $message;
        });
    }
}
