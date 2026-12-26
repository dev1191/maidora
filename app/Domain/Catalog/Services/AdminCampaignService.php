<?php

declare(strict_types=1);

namespace App\Domain\Catalog\Services;

use App\Domain\Catalog\Models\Campaign;
use App\Domain\Catalog\Models\Coupon;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\CampaignChannel;
use App\Enums\CampaignStatus;
use App\Jobs\SendCampaignJob;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminCampaignService
{
    /**
     * @return array<string, mixed>
     */
    public function indexData(): array
    {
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

        return [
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
        ];
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function create(array $validated, Request $request): Campaign
    {
        return DB::transaction(function () use ($validated, $request): Campaign {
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

            return $campaign;
        });
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function update(Campaign $campaign, array $validated, Request $request): Campaign
    {
        return DB::transaction(function () use ($campaign, $validated, $request): Campaign {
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

            return $campaign->refresh();
        });
    }

    public function updateStatus(Campaign $campaign, string $status): void
    {
        $campaign->update(['status' => $status]);
    }

    public function delete(Campaign $campaign): void
    {
        $campaign->delete();
    }

    public function send(Campaign $campaign): void
    {
        SendCampaignJob::dispatch($campaign->id);
    }
}
