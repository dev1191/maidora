<?php

namespace App\Http\Controllers\Admin;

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
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingIssueStatus;
use App\Enums\BookingStatus;
use App\Enums\ContactSubmissionStatus;
use App\Enums\PayoutStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Activitylog\Models\Activity;

class AdminDashboardController extends Controller
{
    public function __invoke(): Response
    {
        Gate::authorize('dashboard.view');

        $payload = Cache::remember('admin:dashboard:metrics', 60, function (): array {
            $todayStart = now()->startOfDay()->utc();
            $todayEnd = now()->endOfDay()->utc();

            $bookingsToday = Booking::query()
                ->whereBetween('created_at', [$todayStart, $todayEnd])
                ->count();

            $searchingCount = Booking::query()
                ->whereIn('status', [BookingStatus::Searching, BookingStatus::Pending])
                ->count();

            $completedCount = Booking::query()
                ->where('status', BookingStatus::Completed)
                ->count();

            $terminalCount = Booking::query()
                ->whereIn('status', [BookingStatus::Completed, BookingStatus::Cancelled, BookingStatus::Failed])
                ->count();

            $fulfilmentRatePercent = $terminalCount > 0
                ? round(($completedCount / $terminalCount) * 100, 1)
                : 100.0;

            $latenciesSeconds = BookingAssignment::query()
                ->join('bookings', 'bookings.id', '=', 'booking_assignments.booking_id')
                ->whereNotNull('booking_assignments.assigned_at')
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

            $onlineWorkersCount = WorkerProfile::query()
                ->where('availability_status', WorkerAvailabilityStatus::Online)
                ->count();

            $busyWorkersCount = WorkerProfile::query()
                ->where('availability_status', WorkerAvailabilityStatus::Busy)
                ->orWhereHas('assignments', fn ($q) => $q->whereIn('status', [
                    BookingAssignmentStatus::Assigned,
                    BookingAssignmentStatus::Accepted,
                ]))
                ->count();

            $idleWorkersCount = max(0, $onlineWorkersCount - $busyWorkersCount);

            $openComplaintsCount = BookingIssue::query()
                ->whereIn('status', [BookingIssueStatus::Open, BookingIssueStatus::Investigating])
                ->count();

            $bookingStatusDistribution = [];
            foreach (BookingStatus::cases() as $status) {
                $bookingStatusDistribution[$status->value] = Booking::query()
                    ->where('status', $status)
                    ->count();
            }

            $workerAvailabilityTrend = collect(range(6, 0))
                ->map(function (int $daysAgo): array {
                    $day = now()->subDays($daysAgo)->startOfDay();
                    $nextDay = $day->copy()->addDay();

                    $onlineCount = Activity::query()
                        ->where('subject_type', WorkerProfile::class)
                        ->where('event', 'updated')
                        ->whereBetween('created_at', [$day, $nextDay])
                        ->whereJsonContains('attribute_changes->availability_status', WorkerAvailabilityStatus::Online->value)
                        ->distinct('subject_id')
                        ->count('subject_id');

                    $busyCount = Activity::query()
                        ->where('subject_type', WorkerProfile::class)
                        ->where('event', 'updated')
                        ->whereBetween('created_at', [$day, $nextDay])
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

            $bookingsTrend = collect(range(6, 0))
                ->map(function (int $daysAgo): array {
                    $day = now()->subDays($daysAgo);
                    $dayQuery = Booking::query()->whereDate('created_at', $day->toDateString());

                    return [
                        'date' => $day->format('M d'),
                        'bookings' => (clone $dayQuery)->count(),
                        'revenue' => round((float) (clone $dayQuery)->sum('total_amount'), 2),
                    ];
                })
                ->values()
                ->all();

            $revenueToday = (float) Booking::query()
                ->whereBetween('created_at', [$todayStart, $todayEnd])
                ->sum('total_amount');

            $payoutsPaidToday = (int) Payout::query()
                ->whereBetween('paid_at', [$todayStart, $todayEnd])
                ->sum('net_minor');

            $pendingPayouts = (int) Payout::query()
                ->where('status', PayoutStatus::Pending)
                ->sum('net_minor');

            $totalWalletBalance = (float) CustomerWallet::query()->sum('balance');

            $avgWorkerRating = BookingWorkerReview::query()->avg('rating');
            $totalReviewsCount = BookingWorkerReview::query()->count();

            $ratingDistribution = [];
            for ($rating = 1; $rating <= 5; $rating++) {
                $ratingDistribution[(string) $rating] = BookingWorkerReview::query()
                    ->where('rating', $rating)
                    ->count();
            }

            return [
                'metrics' => [
                    'staffCount' => User::query()->whereHas('roles')->count(),
                    'customerCount' => CustomerProfile::query()->count(),
                    'workerCount' => WorkerProfile::query()->count(),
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
            ];
        });

        return Inertia::render('admin/dashboard/index', $payload);
    }

    public function refreshCache(): RedirectResponse
    {
        Cache::forget('admin:dashboard:metrics');

        return redirect()->route('admin.dashboard')->with('success', 'Dashboard metrics refreshed.');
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
