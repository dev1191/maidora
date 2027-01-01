<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Support\Models\SupportTicket;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\AdminOperationsService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminOperationsController extends Controller
{
    public function __construct(
        private readonly AdminOperationsService $operationsService,
    ) {}

    public function queues(): Response
    {
        Gate::authorize('dashboard.view');

        return Inertia::render('admin/operations/queues', $this->operationsService->queuesData());
    }

    public function acknowledgeSos(Request $request, int $alert): RedirectResponse
    {
        Gate::authorize('dashboard.view');

        $this->operationsService->acknowledgeSos($alert, $request->user()?->id);

        return back()->with('success', __('messages.operations.sos_acknowledged'));
    }

    public function claimTicket(Request $request, SupportTicket $ticket): RedirectResponse
    {
        Gate::authorize('tickets.claim');

        /** @var User $actor */
        $actor = $request->user();

        $this->operationsService->claimTicket($ticket, $actor);

        return back()->with('success', __('messages.operations.ticket_claimed'));
    }

    public function assignTicket(Request $request, SupportTicket $ticket): RedirectResponse
    {
        Gate::authorize('tickets.assign');

        $validated = $request->validate([
            'assigned_to' => ['required', 'integer', 'exists:users,id'],
        ]);

        /** @var User $actor */
        $actor = $request->user();

        $this->operationsService->assignTicket($ticket, $actor, (int) $validated['assigned_to']);

        return back()->with('success', __('messages.operations.ticket_assigned'));
    }
}
