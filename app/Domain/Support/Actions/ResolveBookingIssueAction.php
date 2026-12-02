<?php

namespace App\Domain\Support\Actions;

use App\Domain\Compensation\Models\Payout;
use App\Domain\Support\Models\BookingIssue;
use App\Enums\BookingIssueStatus;
use App\Enums\PayoutStatus;
use App\Enums\SupportTicketStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class ResolveBookingIssueAction
{
    public function execute(
        BookingIssue $issue,
        User $staff,
        BookingIssueStatus $status,
        ?string $resolutionNotes = null,
        ?int $refundId = null,
        ?int $payoutId = null,
        bool $holdPayout = false,
    ): BookingIssue {
        return DB::transaction(function () use (
            $issue,
            $staff,
            $status,
            $resolutionNotes,
            $refundId,
            $payoutId,
            $holdPayout,
        ): BookingIssue {
            $isFinal = in_array($status, [BookingIssueStatus::Resolved, BookingIssueStatus::Dismissed], true);

            $issue->update([
                'status' => $status,
                'refund_id' => $refundId ?? $issue->refund_id,
                'payout_id' => $payoutId ?? $issue->payout_id,
                'hold_payout' => $holdPayout,
                'resolved_by' => $isFinal ? $staff->id : null,
                'resolved_at' => $isFinal ? now() : null,
                'resolution_notes' => $resolutionNotes ?? $issue->resolution_notes,
            ]);

            if ($holdPayout && ($payoutId ?? $issue->payout_id) !== null) {
                Payout::query()
                    ->whereKey($payoutId ?? $issue->payout_id)
                    ->whereIn('status', [PayoutStatus::Pending, PayoutStatus::Processing])
                    ->update([
                        'status' => PayoutStatus::ExceptionHeld,
                        'failure_reason' => "Held by booking issue {$issue->issue_number}",
                    ]);
            }

            if ($isFinal && $issue->ticket !== null) {
                $issue->ticket->update([
                    'status' => SupportTicketStatus::Resolved,
                    'closed_at' => now(),
                ]);
            }

            return $issue->fresh(['ticket', 'refund', 'payout']);
        });
    }
}
