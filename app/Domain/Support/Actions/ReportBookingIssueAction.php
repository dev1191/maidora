<?php

namespace App\Domain\Support\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Support\Models\BookingIssue;
use App\Domain\Support\Models\SupportTicket;
use App\Domain\Support\Models\SupportTicketMessage;
use App\Enums\BookingIssueSeverity;
use App\Enums\BookingIssueStatus;
use App\Enums\SupportTicketPriority;
use App\Enums\SupportTicketStatus;
use App\Models\User;
use App\Support\LoggingContext;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ReportBookingIssueAction
{
    /**
     * @param  array<int, string>|null  $attachments
     */
    public function execute(
        Booking $booking,
        User $reporter,
        string $category,
        string $title,
        string $description,
        BookingIssueSeverity $severity = BookingIssueSeverity::Medium,
        ?array $attachments = null,
    ): BookingIssue {
        $booking->loadMissing(['activeAssignment', 'assignments']);
        $workerId = $booking->activeAssignment?->worker_id
            ?? $booking->assignments->sortByDesc('id')->first()?->worker_id;

        $isCustomer = $booking->customer_id === $reporter->id;
        $isAssignedWorker = $reporter->workerProfile?->id !== null
            && $reporter->workerProfile->id === $workerId;

        if (! $isCustomer && ! $isAssignedWorker) {
            abort(403, 'You are not authorized to report an issue for this booking.');
        }

        LoggingContext::attach([
            'booking_id' => $booking->id,
            'customer_id' => $booking->customer_id,
            'worker_id' => $workerId,
        ]);

        return DB::transaction(function () use (
            $booking,
            $reporter,
            $workerId,
            $category,
            $title,
            $description,
            $severity,
            $attachments,
            $isCustomer,
        ): BookingIssue {
            $issue = BookingIssue::query()->create([
                'issue_number' => 'ISS-'.now()->format('Ymd').'-'.strtoupper(Str::random(6)),
                'booking_id' => $booking->id,
                'reported_by_user_id' => $reporter->id,
                'worker_profile_id' => $workerId,
                'category' => $category,
                'severity' => $severity,
                'status' => BookingIssueStatus::Open,
                'title' => $title,
                'description' => $description,
            ]);

            $priority = match ($severity) {
                BookingIssueSeverity::Critical => SupportTicketPriority::Urgent,
                BookingIssueSeverity::High => SupportTicketPriority::High,
                BookingIssueSeverity::Low => SupportTicketPriority::Low,
                default => SupportTicketPriority::Normal,
            };

            $ticket = SupportTicket::query()->create([
                'ticket_number' => 'TKT-'.now()->format('Ymd').'-'.strtoupper(Str::random(6)),
                'user_id' => $reporter->id,
                'booking_id' => $booking->id,
                'booking_issue_id' => $issue->id,
                'subject' => $title,
                'category' => $category,
                'priority' => $priority,
                'status' => SupportTicketStatus::Open,
                'last_reply_at' => now(),
            ]);

            SupportTicketMessage::query()->create([
                'support_ticket_id' => $ticket->id,
                'sender_id' => $reporter->id,
                'sender_role' => $isCustomer ? 'customer' : 'worker',
                'body' => $description,
                'is_internal_note' => false,
                'attachments' => $attachments,
            ]);

            return $issue->fresh(['ticket.publicMessages']);
        });
    }
}
