<?php

namespace App\Http\Resources\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingItem;
use App\Domain\Booking\Models\BookingStatusHistory;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Booking
 */
class BookingResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'booking_number' => $this->booking_number,
            'zone_id' => $this->zone_id,
            'booking_type' => $this->booking_type->value,
            'status' => $this->status->value,
            'payment_status' => $this->payment_status->value,
            'duration_minutes' => $this->duration_minutes,
            'scheduled_start_at' => $this->scheduled_start_at?->toIso8601String(),
            'scheduled_end_at' => $this->scheduled_end_at?->toIso8601String(),
            'service_start_at' => $this->service_start_at?->toIso8601String(),
            'service_end_at' => $this->service_end_at?->toIso8601String(),
            'currency' => $this->currency,
            'subtotal' => (float) $this->subtotal,
            'addon_total' => (float) $this->addon_total,
            'discount_total' => (float) $this->discount_total,
            'tax_total' => (float) $this->tax_total,
            'total_amount' => (float) $this->total_amount,
            'address_snapshot' => $this->address_snapshot,
            'pricing_snapshot' => $this->pricing_snapshot,
            'cancellation_reason_code' => $this->cancellation_reason_code,
            'cancelled_at' => $this->cancelled_at?->toIso8601String(),
            'items' => $this->whenLoaded('items', fn (): array => $this->items->map(fn (BookingItem $item): array => [
                'id' => $item->id,
                'item_type' => $item->item_type->value,
                'name' => $item->name_snapshot,
                'duration_minutes' => $item->duration_minutes,
                'quantity' => $item->quantity,
                'unit_price' => (float) $item->unit_price,
                'total_price' => (float) $item->total_price,
            ])->values()->all()),
            'status_history' => $this->whenLoaded('statusHistory', fn (): array => $this->statusHistory->map(fn (BookingStatusHistory $entry): array => [
                'from_status' => $entry->from_status?->value,
                'to_status' => $entry->to_status->value,
                'actor_type' => $entry->actor_type,
                'reason_code' => $entry->reason_code,
                'created_at' => $entry->created_at->toIso8601String(),
            ])->values()->all()),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
