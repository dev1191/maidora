<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Finance\Services\ProfitAndLossService;
use App\Domain\Zone\Models\ServiceZone;
use App\Http\Controllers\Controller;
use Carbon\CarbonInterface;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminFinanceController extends Controller
{
    public function profitAndLoss(Request $request, ProfitAndLossService $service): Response
    {
        Gate::authorize('dashboard.analytics');

        [$from, $to, $zoneId] = $this->resolveFilters($request);

        return Inertia::render('admin/finance/profit-loss', [
            'report' => $service->calculate($from, $to, $zoneId),
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'filters' => [
                'date_from' => $from->toDateString(),
                'date_to' => $to->toDateString(),
                'zone_id' => $zoneId ? (string) $zoneId : 'all',
            ],
        ]);
    }

    public function printProfitAndLoss(Request $request, ProfitAndLossService $service): View
    {
        Gate::authorize('dashboard.analytics');

        [$from, $to, $zoneId] = $this->resolveFilters($request);
        $zoneName = $zoneId !== null
            ? (ServiceZone::query()->whereKey($zoneId)->value('name') ?? "Zone #{$zoneId}")
            : 'All Zones';

        return view('admin.finance.report-pdf', [
            'report' => $service->calculate($from, $to, $zoneId),
            'from' => $from->toDateString(),
            'to' => $to->toDateString(),
            'zoneName' => $zoneName,
        ]);
    }

    public function exportProfitAndLoss(Request $request, ProfitAndLossService $service): StreamedResponse
    {
        Gate::authorize('dashboard.analytics');

        [$from, $to, $zoneId] = $this->resolveFilters($request);
        $report = $service->calculate($from, $to, $zoneId);
        $summary = $report['summary'];
        $filename = "maidora-pnl-{$from->toDateString()}-to-{$to->toDateString()}.csv";

        return response()->streamDownload(function () use ($summary, $report): void {
            $out = fopen('php://output', 'w');
            if ($out === false) {
                return;
            }

            fputcsv($out, ['Section', 'Metric', 'Amount ('.$report['currency'].')']);
            fputcsv($out, ['Income', 'Bookings Revenue', $summary['bookings_revenue']]);
            fputcsv($out, ['Income', 'Service Packs Revenue', $summary['packs_revenue']]);
            fputcsv($out, ['Income', 'Gross Collected', $summary['gross_collected']]);
            fputcsv($out, ['Deductions', 'Tax Collected (Pass-thru)', -$summary['tax_collected']]);
            fputcsv($out, ['Deductions', 'Refunds Issued', -$summary['refunds_total']]);
            fputcsv($out, ['Summary', 'Net Revenue', $summary['net_revenue']]);
            fputcsv($out, ['Costs', 'Worker Shift Earnings', -$summary['worker_shift_cost']]);
            fputcsv($out, ['Costs', 'Worker Booking Bonuses', -$summary['worker_booking_cost']]);
            fputcsv($out, ['Costs', 'Coupon Discounts', -$summary['discounts_total']]);
            fputcsv($out, ['Costs', 'Referral Rewards', -$summary['referral_cost']]);
            fputcsv($out, ['Summary', 'Total Costs', -$summary['total_cost']]);
            fputcsv($out, ['Summary', 'Net Profit / (Loss)', $summary['net_profit']]);
            fputcsv($out, ['Summary', 'Profit Margin (%)', $summary['margin_percent']]);

            fputcsv($out, []);
            fputcsv($out, ['Date', 'Revenue', 'Worker Cost', 'Profit']);
            foreach ($report['daily_series'] as $row) {
                fputcsv($out, [$row['date'], $row['revenue'], $row['cost'], $row['profit']]);
            }

            fclose($out);
        }, $filename, ['Content-Type' => 'text/csv']);
    }

    /**
     * @return array{0: CarbonInterface, 1: CarbonInterface, 2: int<1, max>|null}
     */
    private function resolveFilters(Request $request): array
    {
        $from = $request->filled('date_from')
            ? Carbon::parse((string) $request->query('date_from'))
            : now()->subDays(29);
        $to = $request->filled('date_to')
            ? Carbon::parse((string) $request->query('date_to'))
            : now();

        $rawZone = (string) $request->query('zone_id', '');
        $zoneId = is_numeric($rawZone) && (int) $rawZone > 0 ? (int) $rawZone : null;

        return [$from, $to, $zoneId];
    }
}
