<?php

declare(strict_types=1);

namespace App\Services;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Models\Payment;
use App\Domain\Support\Models\SupportTicket;
use App\Domain\Worker\Models\WorkerProfile;
use App\Models\User;
use App\Settings\OperationsSlaSettings;
use Illuminate\Support\Facades\DB;

class AdminOperationsService
{
    public function __construct(
        private readonly OperationsSlaSettings $sla,
    ) {}

    /**
     * @return array<string, mixed>
     */
    public function queuesData(): array
    {
        $searchingCutoff = now()->subMinutes($this->sla->dispatch_searching_alert_minutes);
        $ticketCutoff = now()->subMinutes($this->sla->ticket_normal_response_minutes);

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

        return [
            'sla' => [
                'dispatch_searching_alert_minutes' => $this->sla->dispatch_searching_alert_minutes,
                'ticket_normal_response_minutes' => $this->sla->ticket_normal_response_minutes,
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
            'sos_alerts' => DB::table('worker_sos_alerts')
                ->join('worker_profiles', 'worker_sos_alerts.worker_profile_id', '=', 'worker_profiles.id')
                ->where('worker_sos_alerts.status', 'open')
                ->select([
                    'worker_sos_alerts.id',
                    'worker_profiles.display_name as worker_name',
                    'worker_profiles.worker_code',
                    'worker_sos_alerts.booking_id',
                    'worker_sos_alerts.notes',
                    'worker_sos_alerts.created_at',
                ])
                ->latest('worker_sos_alerts.id')
                ->get(),
        ];
    }

    public function acknowledgeSos(int $alertId, ?int $userId): void
    {
        DB::table('worker_sos_alerts')
            ->where('id', $alertId)
            ->update([
                'status' => 'acknowledged',
                'acknowledged_by' => $userId,
                'acknowledged_at' => now(),
                'updated_at' => now(),
            ]);
    }

    public function claimTicket(SupportTicket $ticket, User $actor): void
    {
        $previousOwner = $ticket->assigned_to;
        $ticket->update(['assigned_to' => $actor->id]);

        activity()
            ->performedOn($ticket)
            ->causedBy($actor)
            ->withProperties([
                'previous_owner' => $previousOwner,
                'new_owner' => $actor->id,
            ])
            ->log('support_ticket.claimed');
    }

    public function assignTicket(SupportTicket $ticket, User $actor, int $assigneeId): void
    {
        $previousOwner = $ticket->assigned_to;
        $ticket->update(['assigned_to' => $assigneeId]);

        activity()
            ->performedOn($ticket)
            ->causedBy($actor)
            ->withProperties([
                'previous_owner' => $previousOwner,
                'new_owner' => $assigneeId,
            ])
            ->log('support_ticket.assigned');
    }
}
