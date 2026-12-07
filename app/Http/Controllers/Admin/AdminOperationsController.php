<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Models\Payment;
use App\Domain\Support\Models\SupportTicket;
use App\Domain\Worker\Models\WorkerProfile;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Settings\OperationsSlaSettings;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminOperationsController extends Controller
{
    public function queues(OperationsSlaSettings $sla): Response
    {
        Gate::authorize('dashboard.view');

        $searchingCutoff = now()->subMinutes($sla->dispatch_searching_alert_minutes);
        $ticketCutoff = now()->subMinutes($sla->ticket_normal_response_minutes);

        $dispatchQueue = Booking::query()
            ->where('status', 'searching')
            ->where('created_at', '<=', $searchingCutoff)
            ->latest('id')
            ->limit(25)
            ->get(['id', 'booking_number', 'status', 'created_at']);

        $supportQueue = SupportTicket::query()
            ->with('assignee:id,name')
            ->whereIn('status', ['open', 'waiting', 'in_progress'])
            ->latest('id')
            ->limit(25)
            ->get(['id', 'ticket_number', 'subject', 'priority', 'status', 'assigned_to', 'created_at']);

        $verificationQueue = WorkerProfile::query()
            ->where('approval_status', 'pending')
            ->latest('id')
            ->limit(25)
            ->get(['id', 'worker_code', 'display_name', 'approval_status', 'created_at']);

        $financeQueue = Payment::query()
            ->where('status', 'failed')
            ->latest('id')
            ->limit(25)
            ->get(['id', 'booking_id', 'amount', 'status', 'created_at']);

        $agentWorkload = User::query()
            ->whereHas('assignedTickets', fn ($q) => $q->whereIn('status', ['open', 'waiting', 'in_progress']))
            ->withCount(['assignedTickets as open_cases_count' => fn ($q) => $q->whereIn('status', ['open', 'waiting', 'in_progress'])])
            ->get(['id', 'name', 'email']);

        return Inertia::render('admin/operations/queues', [
            'sla' => [
                'dispatch_searching_alert_minutes' => $sla->dispatch_searching_alert_minutes,
                'ticket_normal_response_minutes' => $sla->ticket_normal_response_minutes,
            ],
            'queues' => [
                'dispatch' => $dispatchQueue,
                'support' => $supportQueue,
                'verification' => $verificationQueue,
                'finance' => $financeQueue,
            ],
            'overdue_tickets_count' => SupportTicket::query()
                ->whereIn('status', ['open', 'waiting'])
                ->where('created_at', '<=', $ticketCutoff)
                ->count(),
            'agent_workload' => $agentWorkload,
        ]);
    }

    public function claimTicket(Request $request, SupportTicket $ticket): RedirectResponse
    {
        Gate::authorize('tickets.claim');

        $previousOwner = $ticket->assigned_to;
        $ticket->update(['assigned_to' => $request->user()?->id]);

        activity()
            ->performedOn($ticket)
            ->causedBy($request->user())
            ->withProperties([
                'previous_owner' => $previousOwner,
                'new_owner' => $request->user()?->id,
            ])
            ->log('Support ticket claimed');

        return back()->with('success', 'Ticket claimed.');
    }

    public function transferTicket(Request $request, SupportTicket $ticket): RedirectResponse
    {
        Gate::authorize('tickets.transfer');

        $validated = $request->validate([
            'assigned_to' => ['required', 'integer', 'exists:users,id'],
            'reason' => ['required', 'string', 'max:500'],
        ]);

        $previousOwner = $ticket->assigned_to;
        $ticket->update(['assigned_to' => (int) $validated['assigned_to']]);

        activity()
            ->performedOn($ticket)
            ->causedBy($request->user())
            ->withProperties([
                'previous_owner' => $previousOwner,
                'new_owner' => (int) $validated['assigned_to'],
                'reason' => $validated['reason'],
            ])
            ->log('Support ticket transferred');

        return back()->with('success', 'Ticket transferred.');
    }
}
