<?php

namespace App\Domain\Support\Actions;

use App\Domain\Support\Models\SupportTicket;
use App\Domain\Support\Models\SupportTicketMessage;
use App\Enums\SupportTicketPriority;
use App\Enums\SupportTicketStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CreateSupportTicketAction
{
    /**
     * @param  array<int, string>|null  $attachments
     */
    public function execute(
        User $user,
        string $subject,
        string $category,
        string $description,
        SupportTicketPriority $priority = SupportTicketPriority::Normal,
        ?array $attachments = null,
    ): SupportTicket {
        return DB::transaction(function () use (
            $user,
            $subject,
            $category,
            $description,
            $priority,
            $attachments,
        ): SupportTicket {
            $ticket = SupportTicket::query()->create([
                'ticket_number' => 'TKT-'.now()->format('Ymd').'-'.strtoupper(Str::random(6)),
                'user_id' => $user->id,
                'booking_id' => null,
                'booking_issue_id' => null,
                'subject' => $subject,
                'category' => $category,
                'priority' => $priority,
                'status' => SupportTicketStatus::Open,
                'last_reply_at' => now(),
            ]);

            SupportTicketMessage::query()->create([
                'support_ticket_id' => $ticket->id,
                'sender_id' => $user->id,
                'sender_role' => $user->workerProfile !== null ? 'worker' : 'customer',
                'body' => $description,
                'is_internal_note' => false,
                'attachments' => $attachments,
            ]);

            return $ticket->fresh(['publicMessages']);
        });
    }
}
