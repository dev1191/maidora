<?php

declare(strict_types=1);

namespace App\Domain\Finance\Services;

use App\Domain\Booking\Models\Booking;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Payment\Models\CustomerWalletTransaction;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\Refund;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingStatus;
use App\Enums\LedgerDirection;
use App\Enums\PaymentStatus;
use App\Enums\WorkerEarningSourceType;
use Carbon\CarbonInterface;
use Carbon\CarbonPeriod;
use Illuminate\Support\Facades\DB;

class ProfitAndLossService
{
    /**
     * @return array<string, mixed>
     */
    public function calculate(CarbonInterface $from, CarbonInterface $to, ?int $zoneId = null): array
    {
        $start = $from->copy()->startOfDay();
        $end = $to->copy()->endOfDay();
        $daysCount = max(1, (int) $start->diffInDays($end) + 1);

        $prevEnd = $start->copy()->subSecond();
        $prevStart = $prevEnd->copy()->subDays($daysCount - 1)->startOfDay();

        $summary = $this->summarizePeriod($start, $end, $zoneId);
        $previous = $this->summarizePeriod($prevStart, $prevEnd, $zoneId);

        $comparison = [
            'net_revenue_change_pct' => $this->percentChange($previous['net_revenue'], $summary['net_revenue']),
            'total_cost_change_pct' => $this->percentChange($previous['total_cost'], $summary['total_cost']),
            'net_profit_change_pct' => $this->percentChange($previous['net_profit'], $summary['net_profit']),
            'prev_from' => $prevStart->toDateString(),
            'prev_to' => $prevEnd->toDateString(),
        ];

        $dailySeries = $this->buildDailySeries($start, $end, $zoneId);
        $breakdownByZone = $this->buildZoneBreakdown($start, $end, $zoneId);

        return [
            'summary' => $summary,
            'comparison' => $comparison,
            'daily_series' => $dailySeries,
            'breakdown_by_zone' => $breakdownByZone,
            'currency' => default_currency('INR'),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function summarizePeriod(CarbonInterface $start, CarbonInterface $end, ?int $zoneId): array
    {
        $paymentsQuery = Payment::query()
            ->where('status', PaymentStatus::Paid)
            ->whereBetween(DB::raw('COALESCE(paid_at, created_at)'), [$start, $end]);

        if ($zoneId !== null) {
            $paymentsQuery->whereHas('booking', fn ($q) => $q->where('zone_id', $zoneId));
        }

        $bookingsRevenue = (float) (clone $paymentsQuery)->whereNotNull('booking_id')->sum('amount');
        $packsRevenue = $zoneId === null
            ? (float) (clone $paymentsQuery)->whereNull('booking_id')->sum('amount')
            : 0.0;
        $grossCollected = round($bookingsRevenue + $packsRevenue, 2);

        $completedBookingsQuery = Booking::query()
            ->where('status', BookingStatus::Completed)
            ->whereBetween('updated_at', [$start, $end])
            ->when($zoneId !== null, fn ($q) => $q->where('zone_id', $zoneId));

        $taxCollected = round((float) (clone $completedBookingsQuery)->sum('tax_total'), 2);
        $discountsTotal = round((float) (clone $completedBookingsQuery)->sum('discount_total'), 2);

        $refundsQuery = Refund::query()
            ->where('status', 'succeeded')
            ->whereBetween('created_at', [$start, $end]);

        if ($zoneId !== null) {
            $refundsQuery->whereHas('payment.booking', fn ($q) => $q->where('zone_id', $zoneId));
        }

        $gatewayRefunds = (float) $refundsQuery->sum('amount');
        $walletRefunds = $zoneId === null
            ? (float) CustomerWalletTransaction::query()
                ->whereIn('source_type', ['booking_cancel_refund', 'service_pack_refund'])
                ->whereBetween('created_at', [$start, $end])
                ->sum('amount')
            : 0.0;
        $refundsTotal = round($gatewayRefunds + $walletRefunds, 2);

        $netRevenue = round($grossCollected - $taxCollected - $refundsTotal, 2);

        $earningsQuery = WorkerEarningEntry::query()
            ->where('direction', LedgerDirection::Credit)
            ->whereBetween('earned_at', [$start, $end]);

        if ($zoneId !== null) {
            $earningsQuery->whereHas('worker', fn ($q) => $q->where('home_zone_id', $zoneId));
        }

        $workerShiftCost = round(((float) (clone $earningsQuery)->where('source_type', WorkerEarningSourceType::Shift)->sum('amount_minor')) / 100, 2);
        $workerBookingCost = round(((float) (clone $earningsQuery)->where('source_type', WorkerEarningSourceType::Booking)->sum('amount_minor')) / 100, 2);

        $referralCost = $zoneId === null
            ? round((float) CustomerWalletTransaction::query()
                ->where('source_type', 'referral_reward')
                ->whereBetween('created_at', [$start, $end])
                ->sum('amount'), 2)
            : 0.0;

        $totalCost = round($workerShiftCost + $workerBookingCost + $discountsTotal + $referralCost, 2);
        $netProfit = round($netRevenue - $totalCost, 2);
        $marginPercent = $netRevenue > 0 ? round(($netProfit / $netRevenue) * 100, 1) : 0.0;

        return [
            'bookings_revenue' => $bookingsRevenue,
            'packs_revenue' => $packsRevenue,
            'gross_collected' => $grossCollected,
            'tax_collected' => $taxCollected,
            'refunds_total' => $refundsTotal,
            'net_revenue' => $netRevenue,
            'worker_shift_cost' => $workerShiftCost,
            'worker_booking_cost' => $workerBookingCost,
            'discounts_total' => $discountsTotal,
            'referral_cost' => $referralCost,
            'total_cost' => $totalCost,
            'net_profit' => $netProfit,
            'margin_percent' => $marginPercent,
            'gross_collected_formatted' => format_money($grossCollected),
            'net_revenue_formatted' => format_money($netRevenue),
            'total_cost_formatted' => format_money($totalCost),
            'net_profit_formatted' => format_money($netProfit),
        ];
    }

    /**
     * @return list<array{date: string, label: string, revenue: float, cost: float, profit: float}>
     */
    private function buildDailySeries(CarbonInterface $start, CarbonInterface $end, ?int $zoneId): array
    {
        $paymentsByDay = Payment::query()
            ->where('status', PaymentStatus::Paid)
            ->whereBetween(DB::raw('COALESCE(paid_at, created_at)'), [$start, $end])
            ->when($zoneId !== null, fn ($q) => $q->whereHas('booking', fn ($b) => $b->where('zone_id', $zoneId)))
            ->selectRaw('DATE(COALESCE(paid_at, created_at)) as day, SUM(amount) as total')
            ->groupBy('day')
            ->pluck('total', 'day');

        $earningsByDay = WorkerEarningEntry::query()
            ->where('direction', LedgerDirection::Credit)
            ->whereBetween('earned_at', [$start, $end])
            ->when($zoneId !== null, fn ($q) => $q->whereHas('worker', fn ($w) => $w->where('home_zone_id', $zoneId)))
            ->selectRaw('DATE(earned_at) as day, SUM(amount_minor) as total_minor')
            ->groupBy('day')
            ->pluck('total_minor', 'day');

        $series = [];
        foreach (CarbonPeriod::create($start->copy()->startOfDay(), $end->copy()->startOfDay()) as $day) {
            $key = $day->toDateString();
            $revenue = round((float) ($paymentsByDay[$key] ?? 0), 2);
            $cost = round(((float) ($earningsByDay[$key] ?? 0)) / 100, 2);

            $series[] = [
                'date' => $key,
                'label' => $day->format('M d'),
                'revenue' => $revenue,
                'cost' => $cost,
                'profit' => round($revenue - $cost, 2),
            ];
        }

        return $series;
    }

    /**
     * @return array<int, array{zone_id: int, zone_name: string, revenue: float, worker_cost: float, profit: float, margin_percent: float}>
     */
    private function buildZoneBreakdown(CarbonInterface $start, CarbonInterface $end, ?int $zoneId): array
    {
        $zones = ServiceZone::query()
            ->when($zoneId !== null, fn ($q) => $q->where('id', $zoneId))
            ->orderBy('name')
            ->get(['id', 'name']);

        $revenueByZone = DB::table('payments')
            ->join('bookings', 'bookings.id', '=', 'payments.booking_id')
            ->where('payments.status', PaymentStatus::Paid->value)
            ->whereBetween(DB::raw('COALESCE(payments.paid_at, payments.created_at)'), [$start, $end])
            ->selectRaw('bookings.zone_id, SUM(payments.amount) as total')
            ->groupBy('bookings.zone_id')
            ->pluck('total', 'zone_id');

        $costByZone = DB::table('worker_earning_entries')
            ->join('worker_profiles', 'worker_profiles.id', '=', 'worker_earning_entries.worker_profile_id')
            ->where('worker_earning_entries.direction', LedgerDirection::Credit->value)
            ->whereBetween('worker_earning_entries.earned_at', [$start, $end])
            ->selectRaw('worker_profiles.home_zone_id as zone_id, SUM(worker_earning_entries.amount_minor) as total_minor')
            ->groupBy('worker_profiles.home_zone_id')
            ->pluck('total_minor', 'zone_id');

        return $zones->map(function (ServiceZone $zone) use ($revenueByZone, $costByZone): array {
            $revenue = round((float) ($revenueByZone[$zone->id] ?? 0), 2);
            $cost = round(((float) ($costByZone[$zone->id] ?? 0)) / 100, 2);
            $profit = round($revenue - $cost, 2);
            $margin = $revenue > 0 ? round(($profit / $revenue) * 100, 1) : 0.0;

            return [
                'zone_id' => $zone->id,
                'zone_name' => $zone->name,
                'revenue' => $revenue,
                'worker_cost' => $cost,
                'profit' => $profit,
                'margin_percent' => $margin,
            ];
        })->values()->all();
    }

    private function percentChange(float $previous, float $current): ?float
    {
        if (abs($previous) < 0.01) {
            return null;
        }

        return round((($current - $previous) / abs($previous)) * 100, 1);
    }
}
