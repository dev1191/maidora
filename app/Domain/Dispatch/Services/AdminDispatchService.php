<?php

declare(strict_types=1);

namespace App\Domain\Dispatch\Services;

use App\Domain\Booking\Models\Booking;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingStatus;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Settings\GeneralSettings;
use App\Settings\WorkerSettings;

class AdminDispatchService
{
    /**
     * @return array<string, mixed>
     */
    public function indexData(int $zoneId, string $status, string $date = 'today'): array
    {
        $date = $date === 'all' ? 'all' : 'today';
        $activeStatuses = [
            BookingStatus::Pending->value,
            BookingStatus::Searching->value,
            BookingStatus::Assigned->value,
            BookingStatus::Accepted->value,
            BookingStatus::Arriving->value,
            BookingStatus::Arrived->value,
            BookingStatus::InProgress->value,
            BookingStatus::Failed->value,
        ];

        $timezone = app(GeneralSettings::class)->default_timezone ?: 'UTC';
        $todayStart = now($timezone)->startOfDay()->utc();
        $todayEnd = now($timezone)->endOfDay()->utc();

        $activeBookings = Booking::query()
            ->with([
                'customer:id,name,phone',
                'zone:id,name,code',
                'activeAssignment.worker:id,display_name,worker_code,rating_average,availability_status',
                'execution',
                'items',
            ])
            ->whereIn('status', $activeStatuses)
            ->when($date === 'today', function ($query) use ($todayStart, $todayEnd): void {
                $query->where(function ($q) use ($todayStart, $todayEnd): void {
                    $q->whereBetween('scheduled_start_at', [$todayStart, $todayEnd])
                        ->orWhere(function ($sub) use ($todayStart, $todayEnd): void {
                            $sub->whereNull('scheduled_start_at')
                                ->whereBetween('created_at', [$todayStart, $todayEnd]);
                        });
                });
            })
            ->when($zoneId > 0, fn ($query) => $query->where('zone_id', $zoneId))
            ->when($status !== '', fn ($query) => $query->where('status', $status))
            ->orderByDesc('id')
            ->paginate(15)
            ->withQueryString()
            ->through(function (Booking $booking): array {
                $activeAssignment = $booking->activeAssignment;
                $assignedWorker = $activeAssignment?->worker;

                return [
                    'id' => $booking->id,
                    'booking_number' => $booking->booking_number,
                    'booking_type' => $booking->booking_type->value,
                    'status' => $booking->status->value,
                    'zone_id' => $booking->zone_id,
                    'zone_name' => $booking->zone?->name,
                    'customer_name' => $booking->customer->name ?? $booking->customer->phone ?? 'Customer',
                    'customer_phone' => $booking->customer?->phone,
                    'scheduled_start_at' => format_datetime($booking->scheduled_start_at),
                    'created_at' => format_datetime($booking->created_at),
                    'duration_minutes' => $booking->duration_minutes,
                    'total_amount' => (float) $booking->total_amount,
                    'currency' => $booking->currency,
                    'items_summary' => $booking->items->pluck('name_snapshot')->implode(', '),
                    'assigned_worker' => $assignedWorker !== null ? [
                        'id' => $assignedWorker->id,
                        'worker_code' => $assignedWorker->worker_code,
                        'display_name' => $assignedWorker->display_name,
                        'rating_average' => (float) $assignedWorker->rating_average,
                    ] : null,
                    'assignment_status' => $activeAssignment?->status->value,
                    'offer_round' => $activeAssignment?->offer_round,
                    'offer_expires_at' => format_datetime($activeAssignment?->expires_at),
                ];
            });

        $freshnessSeconds = app(WorkerSettings::class)->location_freshness_seconds;

        $onlineWorkers = WorkerProfile::query()
            ->with(['homeZone:id,name', 'user:id,status,phone', 'user.media'])
            ->where('approval_status', WorkerApprovalStatus::Approved)
            ->whereHas('user', fn ($query) => $query->where('status', UserStatus::Active))
            ->when($zoneId > 0, fn ($query) => $query->where('home_zone_id', $zoneId))
            ->orderByRaw("CASE availability_status WHEN 'online' THEN 0 WHEN 'busy' THEN 1 ELSE 2 END")
            ->orderByDesc('rating_average')
            ->limit(100)
            ->get()
            ->map(function (WorkerProfile $worker) use ($freshnessSeconds): array {
                $isStale = $worker->location_updated_at !== null
                    && $worker->location_updated_at->lt(now()->subSeconds($freshnessSeconds));

                return [
                    'id' => $worker->id,
                    'worker_code' => $worker->worker_code,
                    'display_name' => $worker->display_name,
                    'phone' => $worker->user?->phone,
                    'avatar_url' => $worker->user->avatar,
                    'availability_status' => $worker->availability_status->value,
                    'rating_average' => (float) $worker->rating_average,
                    'home_zone_name' => $worker->homeZone?->name,
                    'current_latitude' => $worker->current_latitude !== null ? (float) $worker->current_latitude : null,
                    'current_longitude' => $worker->current_longitude !== null ? (float) $worker->current_longitude : null,
                    'location_updated_at' => format_datetime($worker->location_updated_at),
                    'is_stale' => $isStale,
                ];
            })
            ->values()
            ->all();

        $inFlightStatuses = [
            BookingStatus::Assigned->value,
            BookingStatus::Accepted->value,
            BookingStatus::Arriving->value,
            BookingStatus::Arrived->value,
            BookingStatus::InProgress->value,
        ];

        $bookingStats = Booking::query()
            ->selectRaw(
                'SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) as searching, '
                .'SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) as failed, '
                .'SUM(CASE WHEN status IN ('.implode(',', array_fill(0, count($inFlightStatuses), '?')).') THEN 1 ELSE 0 END) as in_flight',
                [BookingStatus::Searching->value, BookingStatus::Failed->value, ...$inFlightStatuses],
            )
            ->toBase()
            ->first();

        return [
            'activeBookings' => $activeBookings,
            'onlineWorkers' => $onlineWorkers,
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'filters' => [
                'zone_id' => $zoneId > 0 ? (string) $zoneId : '',
                'status' => $status,
                'date' => $date,
            ],
            'stats' => [
                'searching' => (int) ($bookingStats->searching ?? 0),
                'failed' => (int) ($bookingStats->failed ?? 0),
                'in_flight' => (int) ($bookingStats->in_flight ?? 0),
                'online_workers' => WorkerProfile::query()
                    ->where('approval_status', WorkerApprovalStatus::Approved)
                    ->where('availability_status', WorkerAvailabilityStatus::Online)
                    ->whereHas('user', fn ($query) => $query->where('status', UserStatus::Active))
                    ->count(),
            ],
        ];
    }
}
