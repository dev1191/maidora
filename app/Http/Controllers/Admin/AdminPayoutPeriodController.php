<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Compensation\Actions\ApprovePayoutPeriodAction;
use App\Domain\Compensation\Actions\BuildPayoutPeriodAction;
use App\Domain\Compensation\Actions\OpenPayoutPeriodAction;
use App\Domain\Compensation\Models\PayoutPeriod;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\PayoutPeriodStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminPayoutPeriodController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('payouts.manage');

        $periods = PayoutPeriod::query()
            ->with('zone:id,name')
            ->latest('id')
            ->paginate(20)
            ->through(fn (PayoutPeriod $period): array => [
                'id' => $period->id,
                'code' => $period->code,
                'name' => $period->name,
                'zone_name' => $period->zone?->name ?? 'All Zones',
                'period_start_date' => $period->period_start_date->toDateString(),
                'period_end_date' => $period->period_end_date->toDateString(),
                'currency' => $period->currency,
                'status' => $period->status->value,
                'total_workers' => $period->total_workers,
                'total_gross_minor' => $period->total_gross_minor,
                'total_net_minor' => $period->total_net_minor,
                'exception_count' => $period->exception_count,
                'calculated_at' => $period->calculated_at?->toIso8601String(),
                'approved_at' => $period->approved_at?->toIso8601String(),
                'closed_at' => $period->closed_at?->toIso8601String(),
            ]);

        return Inertia::render('admin/payout-periods/index', [
            'periods' => $periods,
            'zones' => ServiceZone::query()->where('active', true)->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(Request $request, OpenPayoutPeriodAction $action): RedirectResponse
    {
        Gate::authorize('payouts.manage');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'period_start_date' => ['required', 'date'],
            'period_end_date' => ['required', 'date', 'after_or_equal:period_start_date'],
            'currency' => ['required', 'string', 'size:3'],
            'zone_id' => ['nullable', 'exists:service_zones,id'],
        ]);

        $action->execute(
            name: $validated['name'],
            periodStartDate: Carbon::parse($validated['period_start_date']),
            periodEndDate: Carbon::parse($validated['period_end_date']),
            currency: strtoupper($validated['currency']),
            zoneId: $validated['zone_id'] ?? null,
        );

        return back()->with('success', 'Payout period opened.');
    }

    public function build(PayoutPeriod $payoutPeriod, BuildPayoutPeriodAction $action): RedirectResponse
    {
        Gate::authorize('payouts.manage');

        $action->execute($payoutPeriod);

        return back()->with('success', 'Payout period calculated and available earnings reserved.');
    }

    public function approve(Request $request, PayoutPeriod $payoutPeriod, ApprovePayoutPeriodAction $action): RedirectResponse
    {
        Gate::authorize('payouts.manage');

        /** @var User $actor */
        $actor = $request->user();
        $action->execute($payoutPeriod, $actor);

        return back()->with('success', 'Payout period approved and payout jobs dispatched.');
    }

    public function close(PayoutPeriod $payoutPeriod): RedirectResponse
    {
        Gate::authorize('payouts.manage');

        $payoutPeriod->update([
            'status' => PayoutPeriodStatus::Closed,
            'closed_at' => now(),
        ]);

        return back()->with('success', 'Payout period closed.');
    }
}
