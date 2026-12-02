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
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminIssueController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('issues.manage');

        $status = trim((string) $request->string('status', 'all'));

        $issues = BookingIssue::query()
            ->with([
                'booking:id,booking_number,status',
                'reporter:id,name,phone',
                'worker:id,display_name,worker_code',
                'refund:id,refund_reference,status,amount',
                'payout:id,payout_number,status,net_minor,currency',
                'ticket.messages.sender:id,name',
            ])
            ->when($status !== '' && $status !== 'all', fn ($query) => $query->where('status', $status))
            ->latest('id')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (BookingIssue $issue): array => [
                'id' => $issue->id,
                'issue_number' => $issue->issue_number,
                'booking_id' => $issue->booking_id,
                'booking_number' => $issue->booking?->booking_number,
                'reporter_name' => $issue->reporter?->name ?? $issue->reporter?->phone ?? 'User',
                'worker_name' => $issue->worker?->display_name,
                'category' => $issue->category,
                'severity' => $issue->severity->value,
                'status' => $issue->status->value,
                'title' => $issue->title,
                'description' => $issue->description,
                'hold_payout' => $issue->hold_payout,
                'refund' => $issue->refund ? [
                    'id' => $issue->refund->id,
                    'refund_reference' => $issue->refund->refund_reference,
                    'status' => $issue->refund->status->value,
                ] : null,
                'payout' => $issue->payout ? [
                    'id' => $issue->payout->id,
                    'payout_number' => $issue->payout->payout_number,
                    'status' => $issue->payout->status->value,
                ] : null,
                'resolution_notes' => $issue->resolution_notes,
                'created_at_formatted' => format_datetime($issue->created_at),
                'ticket' => $issue->ticket ? [
                    'id' => $issue->ticket->id,
                    'ticket_number' => $issue->ticket->ticket_number,
                    'status' => $issue->ticket->status->value,
                    'messages' => $issue->ticket->messages->map(fn (SupportTicketMessage $msg): array => [
                        'id' => $msg->id,
                        'sender_name' => $msg->sender?->name ?? 'User',
                        'sender_role' => $msg->sender_role,
                        'body' => $msg->body,
                        'is_internal_note' => $msg->is_internal_note,
                        'created_at_formatted' => format_datetime($msg->created_at),
                    ])->values()->all(),
                ] : null,
            ]);

        return Inertia::render('admin/issues/index', [
            'issues' => $issues,
            'statusFilter' => $status,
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

        return back()->with('success', 'Message posted to support ticket.');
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

        return back()->with('success', 'Booking issue updated.');
    }
}
