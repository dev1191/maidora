<?php

namespace App\Http\Resources\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingItem;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Enums\BookingStatus;
use App\Enums\WorkerApprovalStatus;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Crypt;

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
        $worker = null;
        $activeAssignment = $this->activeAssignment;
        if (
            $activeAssignment !== null
            && in_array($this->status, [
                BookingStatus::Assigned,
                BookingStatus::Accepted,
                BookingStatus::Arriving,
                BookingStatus::Arrived,
                BookingStatus::InProgress,
                BookingStatus::Completed,
            ], true)
        ) {
            $workerProfile = $activeAssignment->worker;
            $workerUser = $workerProfile?->user;
            $worker = [
                'id' => $workerProfile?->id,
                'staff_id' => $workerProfile?->worker_code,
                'name' => $workerProfile->display_name ?? $workerUser?->name,
                'photo_url' => $workerUser?->avatar,
                'rating' => $workerProfile !== null ? (float) $workerProfile->rating_average : null,
                'jobs_completed' => $workerProfile->rating_count ?? 0,
                'on_time_percent' => null,
                'training_status' => $workerProfile?->approval_status?->value,
                'recheck_date' => null,
                'languages' => [],
                'verified' => $workerProfile?->approval_status === WorkerApprovalStatus::Approved,
            ];
        }

        $verification = null;
        $requestUser = $request->user();
        $isListEndpoint = $request->routeIs('api.v1.bookings.index');
        if (
            $requestUser !== null
            && $requestUser->id === $this->customer_id
            && ! $isListEndpoint
        ) {
            if ($this->status === BookingStatus::Arrived) {
                $start = $this->formatVerificationCode(
                    'start_code_encrypted',
                    'start_code_expires_at',
                    'start_code',
                    'start_expires_at',
                );
                $verification = [
                    'start_code' => $start['start_code'] ?? null,
                    'start_expires_at' => $start['start_expires_at'] ?? null,
                    'completion_code' => null,
                    'completion_expires_at' => null,
                ];
            } elseif ($this->status === BookingStatus::InProgress) {
                $completion = $this->formatVerificationCode(
                    'completion_code_encrypted',
                    'completion_code_expires_at',
                    'completion_code',
                    'completion_expires_at',
                );
                $verification = [
                    'start_code' => null,
                    'start_expires_at' => null,
                    'completion_code' => $completion['completion_code'] ?? null,
                    'completion_expires_at' => $completion['completion_expires_at'] ?? null,
                ];
            }
        }

        return [
            'id' => $this->id,
            'booking_number' => $this->booking_number,
            'zone_id' => $this->zone_id,
            'booking_type' => $this->booking_type->value,
            'status' => $this->status->value,
            'status_v2' => $this->status->value,
            'payment_status' => $this->payment_status->value,
            'timing' => [
                'scheduled_start_at' => $this->scheduled_start_at?->toIso8601String(),
                'scheduled_end_at' => $this->scheduled_end_at?->toIso8601String(),
                'service_start_at' => $this->service_start_at?->toIso8601String(),
                'service_end_at' => $this->service_end_at?->toIso8601String(),
                'duration_minutes' => $this->duration_minutes,
            ],
            'actions' => [
                'can_cancel' => in_array($this->status, [BookingStatus::Pending, BookingStatus::Searching, BookingStatus::Assigned, BookingStatus::Accepted, BookingStatus::Arriving, BookingStatus::Arrived], true),
                'can_reschedule' => in_array($this->status, [BookingStatus::Pending, BookingStatus::Searching, BookingStatus::Assigned, BookingStatus::Accepted], true),
                'can_extend' => in_array($this->status, [BookingStatus::Assigned, BookingStatus::Accepted, BookingStatus::Arriving, BookingStatus::Arrived, BookingStatus::InProgress], true),
                'can_call' => in_array($this->status, [BookingStatus::Assigned, BookingStatus::Accepted, BookingStatus::Arriving, BookingStatus::Arrived, BookingStatus::InProgress], true),
                'can_chat' => $this->isChatWritable(),
                'can_rate' => $this->status === BookingStatus::Completed,
                'can_tip' => $this->status === BookingStatus::Completed,
            ],
            'duration_minutes' => $this->duration_minutes,
            'scheduled_start_at' => $this->scheduled_start_at?->toIso8601String(),
            'scheduled_end_at' => $this->scheduled_end_at?->toIso8601String(),
            'service_start_at' => $this->service_start_at?->toIso8601String(),
            'service_end_at' => $this->service_end_at?->toIso8601String(),
            'wait_ends_at' => $this->status === BookingStatus::Arrived
                ? $this->updated_at?->copy()->addMinutes(10)->toIso8601String()
                : null,
            'respond_by' => $this->pricing_snapshot['respond_by'] ?? null,
            'earliest_free_time' => $this->pricing_snapshot['earliest_free_time'] ?? null,
            'ended_by' => $this->pricing_snapshot['ended_by'] ?? null,
            'pack_visit' => ! empty($this->pricing_snapshot['customer_pack_id']),
            'saved_amount' => (float) $this->discount_total,
            'currency' => $this->currency,
            'price' => [
                'subtotal' => money_object($this->subtotal, $this->currency),
                'addon_total' => money_object($this->addon_total, $this->currency),
                'discount_total' => money_object($this->discount_total, $this->currency),
                'tax_total' => money_object($this->tax_total, $this->currency),
                'total' => money_object($this->total_amount, $this->currency),
            ],
            'subtotal' => (float) $this->subtotal,
            'addon_total' => (float) $this->addon_total,
            'discount_total' => (float) $this->discount_total,
            'tax_total' => (float) $this->tax_total,
            'total_amount' => (float) $this->total_amount,
            'address_snapshot' => $this->address_snapshot,
            'pricing_snapshot' => $this->pricing_snapshot,
            'cancellation_reason_code' => $this->cancellation_reason_code,
            'cancelled_at' => $this->cancelled_at?->toIso8601String(),
            'worker' => $worker,
            'verification' => $verification,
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

    /**
     * @return array<string, string|null>|null
     */
    private function formatVerificationCode(
        string $encryptedColumn,
        string $expiresColumn,
        string $codeKey,
        string $expiresKey,
    ): ?array {
        $encrypted = $this->{$encryptedColumn};
        if (
            ! is_string($encrypted)
            || $this->{$expiresColumn} === null
            || $this->{$expiresColumn}->isPast()
        ) {
            return null;
        }

        try {
            $code = Crypt::decryptString($encrypted);
        } catch (\Throwable) {
            return null;
        }

        return [
            $codeKey => $code,
            $expiresKey => $this->{$expiresColumn}->toIso8601String(),
        ];
    }
}
