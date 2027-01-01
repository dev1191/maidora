<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Compensation\Models\Payout;
use App\Domain\Payment\Models\Refund;
use App\Domain\Support\Actions\ReplySupportTicketAction;
use App\Domain\Support\Actions\ResolveBookingIssueAction;
use App\Domain\Support\Models\BookingIssue;
use App\Domain\Support\Models\SupportTicket;
use App\Domain\Support\Models\SupportTicketMessage;
use App\Enums\BookingIssueStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Queries\IssueListQuery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminIssueController extends Controller
{
    public function index(Request $request, IssueListQuery $query): Response
    {
        Gate::authorize('issues.manage');

        $supportTickets = SupportTicket::query()
            ->with([
                'assignee:id,name',
                'assignee.media',
                'messages.sender:id,name',
                'messages.sender.media',
            ])
            ->latest('id')
            ->limit(50)
            ->get(['id', 'ticket_number', 'subject', 'priority', 'status', 'assigned_to', 'created_at'])
            ->map(fn (SupportTicket $ticket): array => [
                'id' => $ticket->id,
                'ticket_number' => $ticket->ticket_number,
                'subject' => $ticket->subject,
                'priority' => $ticket->priority,
                'status' => $ticket->status,
                'assignee_name' => $ticket->assignee?->name,
                'assignee_avatar' => $ticket->assignee?->avatar,
                'created_at' => format_datetime($ticket->created_at),
                'messages' => $ticket->messages->map(fn (SupportTicketMessage $msg): array => [
                    'id' => $msg->id,
                    'sender_name' => $msg->sender->name ?? 'User',
                    'sender_avatar' => $msg->sender?->avatar,
                    'sender_role' => $msg->sender_role,
                    'body' => $msg->body,
                    'is_internal_note' => $msg->is_internal_note,
                    'created_at_formatted' => format_datetime($msg->created_at),
                ])->values()->all(),
            ]);

        return Inertia::render('admin/issues/index', [
            'issues' => $query->paginate($request, 20),
            'supportTickets' => $supportTickets,
            'statusFilter' => trim((string) $request->string('status', 'all')),
            'statuses' => array_map(fn (BookingIssueStatus $s): string => $s->value, BookingIssueStatus::cases()),
            'recentRefunds' => Refund::query()->latest('id')->limit(20)->get(['id', 'refund_reference']),
            'recentPayouts' => Payout::query()->latest('id')->limit(20)->get(['id', 'payout_number']),
        ]);
    }

    public function reply(
        Request $request,
        SupportTicket $ticket,
        ReplySupportTicketAction $action,
    ): RedirectResponse {
        Gate::authorize('issues.manage');

        $validated = $request->validate([
            'body' => ['required', 'string', 'max:3000'],
            'is_internal_note' => ['nullable', 'boolean'],
        ]);

        /** @var User $staff */
        $staff = $request->user();

        $action->execute(
            ticket: $ticket,
            sender: $staff,
            senderRole: 'staff',
            body: $validated['body'],
            isInternalNote: (bool) ($validated['is_internal_note'] ?? false),
        );

        return back()->with('success', __('messages.issue.message_posted'));
    }

    public function resolve(
        Request $request,
        BookingIssue $issue,
        ResolveBookingIssueAction $action,
    ): RedirectResponse {
        Gate::authorize('issues.manage');

        $validated = $request->validate([
            'status' => ['required', Rule::enum(BookingIssueStatus::class)],
            'resolution_notes' => ['nullable', 'string', 'max:2000'],
            'refund_id' => ['nullable', 'exists:refunds,id'],
            'payout_id' => ['nullable', 'exists:payouts,id'],
            'hold_payout' => ['nullable', 'boolean'],
        ]);

        /** @var User $staff */
        $staff = $request->user();

        $action->execute(
            issue: $issue,
            staff: $staff,
            status: BookingIssueStatus::from((string) $validated['status']),
            resolutionNotes: $validated['resolution_notes'] ?? null,
            refundId: isset($validated['refund_id']) ? (int) $validated['refund_id'] : null,
            payoutId: isset($validated['payout_id']) ? (int) $validated['payout_id'] : null,
            holdPayout: (bool) ($validated['hold_payout'] ?? false),
        );

        return back()->with('success', __('messages.issue.updated'));
    }
}
