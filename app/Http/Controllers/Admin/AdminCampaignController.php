<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Catalog\Models\Campaign;
use App\Domain\Catalog\Models\Coupon;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\CampaignChannel;
use App\Enums\CampaignStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Catalog\SaveCampaignRequest;
use App\Jobs\SendCampaignJob;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminCampaignController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('campaigns.view');

        $campaigns = Campaign::query()
            ->with(['coupon:id,code,name', 'zones:id,name', 'creator:id,name', 'media'])
            ->latest('id')
            ->get()
            ->map(fn (Campaign $campaign): array => [
                'id' => $campaign->id,
                'name' => $campaign->name,
                'code' => $campaign->code,
                'description' => $campaign->description,
                'channel' => $campaign->channel->value,
                'status' => $campaign->status->value,
                'audience_type' => $campaign->audience_type,
                'coupon_id' => $campaign->coupon_id,
                'coupon_code' => $campaign->coupon?->code,
                'subject' => $campaign->subject,
                'message' => $campaign->message,
                'starts_at' => $campaign->starts_at?->format('Y-m-d\TH:i'),
                'ends_at' => $campaign->ends_at?->format('Y-m-d\TH:i'),
                'sent_count' => $campaign->sent_count,
                'created_by_name' => $campaign->creator?->name,
                'zone_ids' => $campaign->zones->pluck('id')->values()->all(),
                'zone_names' => $campaign->zones->pluck('name')->values()->all(),
                'image_url' => $campaign->getFirstMediaUrl('image', 'banner') ?: ($campaign->getFirstMediaUrl('image') ?: null),
                'thumb_url' => $campaign->getFirstMediaUrl('image', 'thumb') ?: ($campaign->getFirstMediaUrl('image') ?: null),
            ]);

        return Inertia::render('admin/campaigns/index', [
            'campaigns' => $campaigns,
            'coupons' => Coupon::query()->orderBy('code')->get(['id', 'code', 'name']),
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'channels' => collect(CampaignChannel::cases())->map(fn (CampaignChannel $channel): array => [
                'value' => $channel->value,
                'label' => match ($channel) {
                    CampaignChannel::Push => 'Push Notification',
                    CampaignChannel::Sms => 'SMS',
                    CampaignChannel::Email => 'Email',
                    CampaignChannel::InApp => 'In-App Banner',
                },
            ])->values()->all(),
            'statuses' => collect(CampaignStatus::cases())->map(fn (CampaignStatus $status): array => [
                'value' => $status->value,
                'label' => ucfirst($status->value),
            ])->values()->all(),
        ]);
    }

    public function store(SaveCampaignRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        DB::transaction(function () use ($validated, $request): void {
            $campaign = Campaign::query()->create([
                'name' => $validated['name'],
                'code' => $validated['code'],
                'description' => $validated['description'] ?? null,
                'channel' => $validated['channel'],
                'status' => $validated['status'],
                'audience_type' => $validated['audience_type'],
                'coupon_id' => $validated['coupon_id'] ?? null,
                'subject' => $validated['subject'] ?? null,
                'message' => $validated['message'],
                'starts_at' => $validated['starts_at'] ?? null,
                'ends_at' => $validated['ends_at'] ?? null,
                'created_by' => $request->user()?->id,
            ]);

            $campaign->zones()->sync($validated['zone_ids'] ?? []);

            if ($request->hasFile('image')) {
                $campaign->addMediaFromRequest('image')->toMediaCollection('image');
            }
        });

        return back()->with('success', 'Campaign created.');
    }

    public function update(SaveCampaignRequest $request, Campaign $campaign): RedirectResponse
    {
        $validated = $request->validated();

        DB::transaction(function () use ($campaign, $validated, $request): void {
            $campaign->update([
                'name' => $validated['name'],
                'code' => $validated['code'],
                'description' => $validated['description'] ?? null,
                'channel' => $validated['channel'],
                'status' => $validated['status'],
                'audience_type' => $validated['audience_type'],
                'coupon_id' => $validated['coupon_id'] ?? null,
                'subject' => $validated['subject'] ?? null,
                'message' => $validated['message'],
                'starts_at' => $validated['starts_at'] ?? null,
                'ends_at' => $validated['ends_at'] ?? null,
            ]);

            $campaign->zones()->sync($validated['zone_ids'] ?? []);

            if ($request->boolean('remove_image')) {
                $campaign->clearMediaCollection('image');
            }

            if ($request->hasFile('image')) {
                $campaign->addMediaFromRequest('image')->toMediaCollection('image');
            }
        });

        return back()->with('success', 'Campaign updated.');
    }

    public function updateStatus(Request $request, Campaign $campaign): RedirectResponse
    {
        Gate::authorize('campaigns.manage');

        $validated = $request->validate([
            'status' => ['required', Rule::enum(CampaignStatus::class)],
        ]);

        $campaign->update([
            'status' => $validated['status'],
        ]);

        return back()->with('success', 'Campaign status updated.');
    }

    public function destroy(Campaign $campaign): RedirectResponse
    {
        Gate::authorize('campaigns.manage');

        $campaign->delete();

        return back()->with('success', 'Campaign deleted.');
    }

    public function send(Campaign $campaign): RedirectResponse
    {
        Gate::authorize('campaigns.manage');

        SendCampaignJob::dispatch($campaign->id);

        return back()->with('success', "Campaign [{$campaign->code}] queued for {$campaign->channel->value} delivery.");
    }
}
