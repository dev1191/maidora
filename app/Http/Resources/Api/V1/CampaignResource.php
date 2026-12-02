<?php

namespace App\Http\Resources\Api\V1;

use App\Domain\Catalog\Models\Campaign;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Campaign
 */
class CampaignResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $coupon = $this->coupon;

        return [
            'id' => $this->id,
            'name' => $this->name,
            'code' => $this->code,
            'description' => $this->description,
            'channel' => $this->channel->value,
            'audience_type' => $this->audience_type,
            'subject' => $this->subject,
            'message' => $this->message,
            'image_url' => $this->getFirstMediaUrl('image', 'banner') ?: ($this->getFirstMediaUrl('image') ?: null),
            'thumb_url' => $this->getFirstMediaUrl('image', 'thumb') ?: ($this->getFirstMediaUrl('image') ?: null),
            'starts_at' => $this->starts_at?->toIso8601String(),
            'ends_at' => $this->ends_at?->toIso8601String(),
            'coupon' => $coupon !== null && $coupon->isCurrentlyValid() ? [
                'id' => $coupon->id,
                'code' => $coupon->code,
                'name' => $coupon->name,
                'discount_type' => $coupon->discount_type->value,
                'discount_value' => (float) $coupon->discount_value,
                'max_discount_amount' => $coupon->max_discount_amount !== null ? (float) $coupon->max_discount_amount : null,
                'min_booking_amount' => $coupon->min_booking_amount !== null ? (float) $coupon->min_booking_amount : null,
            ] : null,
            'zones' => $this->zones->map(fn ($zone): array => [
                'id' => $zone->id,
                'name' => $zone->name,
                'code' => $zone->code,
            ])->values()->all(),
        ];
    }
}
