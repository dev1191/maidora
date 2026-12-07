<?php

namespace App\Domain\Growth\Actions;

use App\Domain\Catalog\Models\Campaign;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

class SaveCampaignAction
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function execute(
        array $data,
        ?Campaign $campaign = null,
        ?int $createdBy = null,
        ?UploadedFile $image = null,
        bool $removeImage = false,
    ): Campaign {
        return DB::transaction(function () use ($data, $campaign, $createdBy, $image, $removeImage): Campaign {
            $attributes = [
                'name' => $data['name'],
                'code' => $data['code'],
                'description' => $data['description'] ?? null,
                'channel' => $data['channel'],
                'status' => $data['status'],
                'audience_type' => $data['audience_type'],
                'coupon_id' => $data['coupon_id'] ?? null,
                'subject' => $data['subject'] ?? null,
                'message' => $data['message'],
                'starts_at' => $data['starts_at'] ?? null,
                'ends_at' => $data['ends_at'] ?? null,
            ];

            if ($campaign === null) {
                $attributes['created_by'] = $createdBy;
                $campaign = Campaign::query()->create($attributes);
            } else {
                $campaign->update($attributes);
            }

            $campaign->zones()->sync($data['zone_ids'] ?? []);

            if ($removeImage) {
                $campaign->clearMediaCollection('image');
            }

            if ($image !== null) {
                $campaign->clearMediaCollection('image');
                $campaign->addMedia($image)->toMediaCollection('image');
            }

            return $campaign;
        });
    }
}
