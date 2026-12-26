<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdatePlatformSettingsRequest;
use App\Services\AdminSettingsService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminSettingsController extends Controller
{
    public function __construct(
        private readonly AdminSettingsService $settingsService,
    ) {}

    public function edit(): Response
    {
        Gate::authorize('settings.manage');

        return Inertia::render('admin/settings/index', $this->settingsService->editData());
    }

    public function update(UpdatePlatformSettingsRequest $request): RedirectResponse
    {
        Gate::authorize('settings.manage');

        $this->settingsService->update($request, $request->validated());

        return back()->with('success', 'Platform settings updated successfully.');
    }

    public function updateSla(Request $request): RedirectResponse
    {
        Gate::authorize('settings.manage');

        $validated = $request->validate([
            'dispatch_searching_alert_minutes' => ['required', 'integer', 'min:1'],
            'ticket_high_priority_response_minutes' => ['required', 'integer', 'min:1'],
            'ticket_normal_response_minutes' => ['required', 'integer', 'min:1'],
            'worker_verification_review_hours' => ['required', 'integer', 'min:1'],
            'safety_issue_acknowledge_minutes' => ['required', 'integer', 'min:1'],
            'finance_exception_review_hours' => ['required', 'integer', 'min:1'],
            'grace_time_minutes' => ['sometimes', 'integer', 'min:0'],
            'on_time_bonus_minor' => ['sometimes', 'integer', 'min:0'],
            'late_penalty_minor' => ['sometimes', 'integer', 'min:0'],
            'absent_penalty_minor' => ['sometimes', 'integer', 'min:0'],
            'late_cancel_fee_minor' => ['sometimes', 'integer', 'min:0'],
            'door_wait_minutes' => ['sometimes', 'integer', 'min:0'],
            'max_earnings_date_range_days' => ['sometimes', 'integer', 'min:1', 'max:3650'],
        ]);

        $this->settingsService->updateSla($validated);

        return back()->with('success', 'Operations SLA settings updated.');
    }
}
