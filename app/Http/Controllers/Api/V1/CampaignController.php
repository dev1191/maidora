<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Catalog\Models\Campaign;
use App\Enums\CampaignChannel;
use App\Enums\CampaignStatus;
use App\Http\Resources\Api\V1\CampaignResource;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CampaignController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'zone_id' => ['sometimes', 'integer', 'min:1'],
            'channel' => ['sometimes', 'string', Rule::enum(CampaignChannel::class)],
            'audience' => ['sometimes', 'string', Rule::in(['customer', 'worker'])],
        ]);

        $now = now();
        $zoneId = (int) ($validated['zone_id'] ?? 0);
        $channel = (string) ($validated['channel'] ?? '');
        $audience = (string) ($validated['audience'] ?? '');

        $campaigns = Campaign::query()
            ->with(['coupon', 'zones:id,name,code', 'media'])
            ->where('status', CampaignStatus::Active)
            ->where(function (Builder $query) use ($now): void {
                $query->whereNull('starts_at')->orWhere('starts_at', '<=', $now);
            })
            ->where(function (Builder $query) use ($now): void {
                $query->whereNull('ends_at')->orWhere('ends_at', '>=', $now);
            })
            ->when($channel !== '', fn (Builder $query) => $query->where('channel', $channel))
            ->when($audience === 'customer', fn (Builder $query) => $query->whereIn('audience_type', [
                'all_customers',
                'new_customers',
                'repeat_customers',
                'inactive_customers',
                'all_users',
            ]))
            ->when($audience === 'worker', fn (Builder $query) => $query->whereIn('audience_type', [
                'all_workers',
                'active_workers',
                'inactive_workers',
                'all_users',
            ]))
            ->when($zoneId > 0, function (Builder $query) use ($zoneId): void {
                $query->where(function (Builder $sub) use ($zoneId): void {
                    $sub->whereDoesntHave('zones')
                        ->orWhereHas('zones', fn (Builder $z) => $z->where('service_zones.id', $zoneId));
                });
            })
            ->latest('id')
            ->get();

        return $this->success(CampaignResource::collection($campaigns));
    }

    public function show(Campaign $campaign): JsonResponse
    {
        $now = now();

        $isLive = $campaign->status === CampaignStatus::Active
            && ($campaign->starts_at === null || $campaign->starts_at->lte($now))
            && ($campaign->ends_at === null || $campaign->ends_at->gte($now));

        abort_unless($isLive, 404);

        $campaign->loadMissing(['coupon', 'zones:id,name,code', 'media']);

        return $this->success(CampaignResource::make($campaign));
    }
}
