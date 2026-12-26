<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Catalog\Models\Campaign;
use App\Domain\Catalog\Services\AdminCampaignService;
use App\Enums\CampaignStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Catalog\SaveCampaignRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminCampaignController extends Controller
{
    public function __construct(
        private readonly AdminCampaignService $campaignService,
    ) {}

    public function index(): Response
    {
        Gate::authorize('campaigns.view');

        return Inertia::render('admin/campaigns/index', $this->campaignService->indexData());
    }

    public function store(SaveCampaignRequest $request): RedirectResponse
    {
        $this->campaignService->create($request->validated(), $request);

        return back()->with('success', 'Campaign created.');
    }

    public function update(SaveCampaignRequest $request, Campaign $campaign): RedirectResponse
    {
        $this->campaignService->update($campaign, $request->validated(), $request);

        return back()->with('success', 'Campaign updated.');
    }

    public function updateStatus(Request $request, Campaign $campaign): RedirectResponse
    {
        Gate::authorize('campaigns.manage');

        $validated = $request->validate([
            'status' => ['required', Rule::enum(CampaignStatus::class)],
        ]);

        $this->campaignService->updateStatus($campaign, (string) $validated['status']);

        return back()->with('success', 'Campaign status updated.');
    }

    public function destroy(Campaign $campaign): RedirectResponse
    {
        Gate::authorize('campaigns.manage');

        $this->campaignService->delete($campaign);

        return back()->with('success', 'Campaign deleted.');
    }

    public function send(Campaign $campaign): RedirectResponse
    {
        Gate::authorize('campaigns.manage');

        $this->campaignService->send($campaign);

        return back()->with('success', "Campaign [{$campaign->code}] queued for {$campaign->channel->value} delivery.");
    }
}
