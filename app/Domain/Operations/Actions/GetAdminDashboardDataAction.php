<?php

namespace App\Domain\Operations\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Compensation\Models\Payout;
use App\Domain\Content\Models\ContactSubmission;
use App\Domain\Content\Models\Faq;
use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Payment\Models\CustomerWallet;
use App\Domain\Support\Models\BookingIssue;
use App\Domain\Support\Models\BookingWorkerReview;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingIssueStatus;
use App\Enums\BookingStatus;
use App\Enums\ContactSubmissionStatus;
use App\Enums\PayoutStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use App\Settings\GeneralSettings;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Spatie\Activitylog\Models\Activity;

class GetAdminDashboardDataAction
{
    /**
     * @return array<string, mixed>
     */
    public function execute(?int $zoneId = null, int $days = 7): array
    {
        $validDays = in_array($days, [7, 30, 90], true) ? $days : 7;

        $zones = ServiceZone::query()
            ->where('active', true)
            ->orderBy('name')
            ->get(['id', 'name', 'code'])
            ->map(fn (ServiceZone $zone): array => [
                'id' => $zone->id,
                'name' => $zone->name,
                'code' => $zone->code,
            ])
            ->values()
            ->all();

        $validZoneId = $zoneId !== null && collect($zones)->contains('id', $zoneId)
            ? $zoneId
            : null;

        $currency = app(GeneralSettings::class)->default_currency ?: 'INR';

        $cacheKey = $this->cacheKey($validZoneId, $validDays);

        $payload = Cache::remember($cacheKey, 300, function () use ($validZoneId, $validDays, $currency): array {
            $todayStart = now()->startOfDay()->utc();
            $todayEnd = now()->endOfDay()->utc();

            $bookingScope = fn () => Booking::query()
                ->when($validZoneId, fn ($q) => $q->where('zone_id', $validZoneId));

            $workerScope = fn () => WorkerProfile::query()
                ->when($validZoneId, fn ($q) => $q->where('home_zone_id', $validZoneId));

            $bookingsToday = $bookingScope()
                ->whereBetween('created_at', [$todayStart, $todayEnd])
                ->count();

            $searchingCount = $bookingScope()
                ->whereIn('status', [BookingStatus::Searching, BookingStatus::Pending])
                ->count();

            $completedCount = $bookingScope()
                ->where('status', BookingStatus::Completed)
                ->count();

            $terminalCount = $bookingScope()
                ->whereIn('status', [BookingStatus::Completed, BookingStatus::Cancelled, BookingStatus::Failed])
                ->count();

            $fulfilmentRatePercent = $terminalCount > 0
                ? round(($completedCount / $terminalCount) * 100, 1)
                : 100.0;

            $latenciesSeconds = BookingAssignment::query()
                ->join('bookings', 'bookings.id', '=', 'booking_assignments.booking_id')
                ->whereNotNull('booking_assignments.assigned_at')
                ->when($validZoneId, fn ($q) => $q->where('bookings.zone_id', $validZoneId))
                ->orderByDesc('booking_assignments.id')
                ->limit(200)
                ->get(['bookings.created_at as booking_created_at', 'booking_assignments.assigned_at as assigned_at'])
                ->map(function ($row): int {
                    $created = Carbon::parse((string) $row->getAttribute('booking_created_at'));
                    $assigned = Carbon::parse($row->assigned_at);

                    return max(0, (int) $created->diffInSeconds($assigned));
                })
                ->sort()
                ->values();

            $latencyMedianSeconds = $this->percentile(array_values($latenciesSeconds->all()), 50);
            $latencyP95Seconds = $this->percentile(array_values($latenciesSeconds->all()), 95);

            $onlineWorkersCount = $workerScope()
                ->where('availability_status', WorkerAvailabilityStatus::Online)
                ->count();

            $busyWorkersCount = $workerScope()
                ->where(function ($query): void {
                    $query->where('availability_status', WorkerAvailabilityStatus::Busy)
                        ->orWhereHas('assignments', fn ($q) => $q->whereIn('status', [
                            BookingAssignmentStatus::Assigned,
                            BookingAssignmentStatus::Accepted,
                        ]));
                })
                ->count();

            $idleWorkersCount = max(0, $onlineWorkersCount - $busyWorkersCount);

            $openComplaintsCount = BookingIssue::query()
                ->whereIn('status', [BookingIssueStatus::Open, BookingIssueStatus::Investigating])
                ->when($validZoneId, fn ($q) => $q->whereHas('booking', fn ($b) => $b->where('zone_id', $validZoneId)))
                ->count();

            $statusCounts = $bookingScope()
                ->selectRaw('status, COUNT(*) as aggregate')
                ->groupBy('status')
                ->pluck('aggregate', 'status');

            $bookingStatusDistribution = [];
            foreach (BookingStatus::cases() as $status) {
                $bookingStatusDistribution[$status->value] = (int) ($statusCounts[$status->value] ?? 0);
            }

            $zoneWorkerIds = $validZoneId !== null
                ? WorkerProfile::query()->where('home_zone_id', $validZoneId)->pluck('id')->all()
                : null;

            $workerAvailabilityTrend = collect(range($validDays - 1, 0))
                ->map(function (int $daysAgo) use ($zoneWorkerIds): array {
                    $day = now()->subDays($daysAgo)->startOfDay();
                    $nextDay = $day->copy()->addDay();

                    $onlineCount = Activity::query()
                        ->where('subject_type', WorkerProfile::class)
                        ->where('event', 'updated')
                        ->whereBetween('created_at', [$day, $nextDay])
                        ->when($zoneWorkerIds !== null, fn ($q) => $q->whereIn('subject_id', $zoneWorkerIds))
                        ->whereJsonContains('attribute_changes->availability_status', WorkerAvailabilityStatus::Online->value)
                        ->distinct('subject_id')
                        ->count('subject_id');

                    $busyCount = Activity::query()
                        ->where('subject_type', WorkerProfile::class)
                        ->where('event', 'updated')
                        ->whereBetween('created_at', [$day, $nextDay])
                        ->when($zoneWorkerIds !== null, fn ($q) => $q->whereIn('subject_id', $zoneWorkerIds))
                        ->whereJsonContains('attribute_changes->availability_status', WorkerAvailabilityStatus::Busy->value)
                        ->distinct('subject_id')
                        ->count('subject_id');

                    return [
                        'date' => $day->format('M d'),
                        'online' => $onlineCount,
                        'busy' => $busyCount,
                    ];
                })
                ->values()
                ->all();

            $trendStart = now()->subDays($validDays - 1)->startOfDay();
            $trendEnd = now()->endOfDay();

            $trendRows = $bookingScope()
                ->whereBetween('created_at', [$trendStart, $trendEnd])
                ->selectRaw('DATE(created_at) as day, COUNT(*) as bookings_count, COALESCE(SUM(total_amount), 0) as revenue_sum')
                ->groupByRaw('DATE(created_at)')
                ->get()
                ->keyBy('day');

            $bookingsTrend = collect(range($validDays - 1, 0))
                ->map(function (int $daysAgo) use ($trendRows): array {
                    $day = now()->subDays($daysAgo);
                    $row = $trendRows->get($day->toDateString());

                    return [
                        'date' => $day->format('M d'),
                        'bookings' => (int) ($row->bookings_count ?? 0),
                        'revenue' => round((float) ($row->revenue_sum ?? 0), 2),
                    ];
                })
                ->values()
                ->all();

            $revenueToday = (float) $bookingScope()
                ->whereBetween('created_at', [$todayStart, $todayEnd])
                ->sum('total_amount');

            $payoutScope = fn () => Payout::query()
                ->when($validZoneId, fn ($q) => $q->whereHas('worker', fn ($w) => $w->where('home_zone_id', $validZoneId)));

            $payoutsPaidToday = (int) $payoutScope()
                ->whereBetween('paid_at', [$todayStart, $todayEnd])
                ->sum('net_minor');

            $pendingPayouts = (int) $payoutScope()
                ->where('status', PayoutStatus::Pending)
                ->sum('net_minor');

            $totalWalletBalance = (float) CustomerWallet::query()->sum('balance');

            $reviewScope = fn () => BookingWorkerReview::query()
                ->when($validZoneId, fn ($q) => $q->whereHas('booking', fn ($b) => $b->where('zone_id', $validZoneId)));

            $avgWorkerRating = $reviewScope()->avg('rating');
            $totalReviewsCount = $reviewScope()->count();

            $ratingCounts = $reviewScope()
                ->selectRaw('rating, COUNT(*) as aggregate')
                ->groupBy('rating')
                ->pluck('aggregate', 'rating');

            $ratingDistribution = [];
            for ($rating = 1; $rating <= 5; $rating++) {
                $ratingDistribution[(string) $rating] = (int) ($ratingCounts[$rating] ?? 0);
            }

            return [
                'metrics' => [
                    'staffCount' => User::query()->whereHas('roles')->count(),
                    'customerCount' => CustomerProfile::query()->count(),
                    'workerCount' => $workerScope()->count(),
                    'openContactsCount' => ContactSubmission::query()
                        ->where('status', ContactSubmissionStatus::New)
                        ->count(),
                    'publishedFaqsCount' => Faq::query()->where('is_published', true)->count(),
                    'bookingsToday' => $bookingsToday,
                    'searchingCount' => $searchingCount,
                    'assignmentLatencyMedianSeconds' => $latencyMedianSeconds,
                    'assignmentLatencyP95Seconds' => $latencyP95Seconds,
                    'fulfilmentRatePercent' => $fulfilmentRatePercent,
                    'workersOnlineCount' => $onlineWorkersCount,
                    'workersIdleCount' => $idleWorkersCount,
                    'workersBusyCount' => $busyWorkersCount,
                    'openComplaintsCount' => $openComplaintsCount,
                    'bookingStatusDistribution' => $bookingStatusDistribution,
                    'revenueToday' => $revenueToday,
                    'payoutsPaidToday' => $payoutsPaidToday,
                    'pendingPayouts' => $pendingPayouts,
                    'totalWalletBalance' => $totalWalletBalance,
                    'avgWorkerRating' => $avgWorkerRating ? round((float) $avgWorkerRating, 1) : 0.0,
                    'totalReviewsCount' => $totalReviewsCount,
                    'ratingDistribution' => $ratingDistribution,
                ],
                'recentContacts' => ContactSubmission::query()
                    ->latest('id')
                    ->limit(5)
                    ->get(['id', 'name', 'subject', 'status', 'created_at'])
                    ->values()
                    ->all(),
                'bookingsTrend' => $bookingsTrend,
                'workerAvailabilityTrend' => $workerAvailabilityTrend,
                'currency' => $currency,
                'lastUpdatedAt' => now()->toIso8601String(),
            ];
        });

        return [
            ...$payload,
            'zones' => $zones,
            'selectedZoneId' => $validZoneId,
            'selectedDays' => $validDays,
        ];
    }

    public function refreshCache(?int $zoneId = null): void
    {
        foreach ([7, 30, 90] as $days) {
            Cache::forget($this->cacheKey(null, $days));

            if ($zoneId !== null) {
                Cache::forget($this->cacheKey($zoneId, $days));
            }
        }
    }

    private function cacheKey(?int $zoneId, int $days = 7): string
    {
        $scope = $zoneId !== null ? "zone:{$zoneId}" : 'all';

        return "admin:dashboard:metrics:{$scope}:{$days}d";
    }

    /**
     * @param  list<int>  $sortedValues
     */
    private function percentile(array $sortedValues, int $percentile): int
    {
        $count = count($sortedValues);
        if ($count === 0) {
            return 0;
        }

        $index = (int) ceil(($percentile / 100) * $count) - 1;
        $clamped = max(0, min($count - 1, $index));

        return $sortedValues[$clamped];
    }
}
