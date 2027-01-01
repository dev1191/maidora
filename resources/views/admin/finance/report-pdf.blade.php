<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Maidora Finance Report ({{ $from }} to {{ $to }})</title>
    <style>
        :root {
            --text: #111827;
            --muted: #6b7280;
            --border: #e5e7eb;
            --bg-subtle: #f9fafb;
            --emerald: #047857;
            --emerald-bg: #ecfdf5;
            --red: #b91c1c;
            --red-bg: #fef2f2;
        }

        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            padding: 24px;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            font-size: 13px;
            line-height: 1.5;
            color: var(--text);
            background: #f3f4f6;
        }

        .toolbar {
            max-width: 960px;
            margin: 0 auto 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }

        .toolbar-actions {
            display: flex;
            gap: 8px;
        }

        .btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 14px;
            font-size: 13px;
            font-weight: 500;
            border-radius: 6px;
            border: 1px solid var(--border);
            background: #fff;
            color: var(--text);
            cursor: pointer;
            text-decoration: none;
        }

        .btn-primary {
            background: #111827;
            color: #fff;
            border-color: #111827;
        }

        .page {
            max-width: 960px;
            margin: 0 auto;
            background: #fff;
            padding: 36px 40px;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
        }

        .header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 16px;
            border-bottom: 2px solid var(--text);
            padding-bottom: 16px;
            margin-bottom: 24px;
        }

        .header h1 {
            margin: 0 0 4px;
            font-size: 22px;
            font-weight: 700;
            letter-spacing: -0.02em;
        }

        .header p {
            margin: 0;
            color: var(--muted);
            font-size: 12px;
        }

        .meta {
            text-align: right;
            font-size: 12px;
            color: var(--muted);
        }

        .meta strong {
            color: var(--text);
        }

        .kpi-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 12px;
            margin-bottom: 24px;
        }

        .kpi {
            border: 1px solid var(--border);
            border-radius: 6px;
            padding: 12px 14px;
            background: var(--bg-subtle);
        }

        .kpi.profit {
            background: var(--emerald-bg);
            border-color: #a7f3d0;
        }

        .kpi.loss {
            background: var(--red-bg);
            border-color: #fecaca;
        }

        .kpi-label {
            font-size: 11px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.03em;
            color: var(--muted);
            margin-bottom: 4px;
        }

        .kpi-value {
            font-size: 18px;
            font-weight: 700;
            font-variant-numeric: tabular-nums;
        }

        .kpi-sub {
            font-size: 11px;
            color: var(--muted);
            margin-top: 2px;
        }

        .text-emerald { color: var(--emerald); }
        .text-red { color: var(--red); }
        .text-right { text-align: right; }
        .num { font-variant-numeric: tabular-nums; white-space: nowrap; }

        .section {
            margin-bottom: 24px;
            break-inside: avoid;
        }

        .section h2 {
            margin: 0 0 10px;
            font-size: 14px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: var(--text);
            border-bottom: 1px solid var(--border);
            padding-bottom: 6px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 12px;
        }

        th, td {
            padding: 7px 10px;
            border-bottom: 1px solid var(--border);
            text-align: left;
        }

        th {
            background: var(--bg-subtle);
            font-weight: 600;
            color: var(--muted);
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.03em;
        }

        tr.bold td {
            font-weight: 700;
            background: var(--bg-subtle);
        }

        tr.total-profit td {
            font-weight: 700;
            font-size: 13px;
            background: var(--emerald-bg);
            color: var(--emerald);
            border-top: 2px solid #a7f3d0;
            border-bottom: 2px solid #a7f3d0;
        }

        tr.total-loss td {
            font-weight: 700;
            font-size: 13px;
            background: var(--red-bg);
            color: var(--red);
            border-top: 2px solid #fecaca;
            border-bottom: 2px solid #fecaca;
        }

        .footer {
            margin-top: 28px;
            padding-top: 12px;
            border-top: 1px solid var(--border);
            display: flex;
            justify-content: space-between;
            font-size: 11px;
            color: var(--muted);
        }

        .brand-logo {
            height: 36px;
            width: auto;
            margin-bottom: 6px;
            display: block;
        }

        .charts-grid {
            display: grid;
            grid-template-columns: 3fr 2fr;
            gap: 16px;
            margin-bottom: 24px;
            break-inside: avoid;
        }

        .chart-card {
            border: 1px solid var(--border);
            border-radius: 6px;
            padding: 14px;
            background: #fff;
        }

        .chart-title {
            margin: 0 0 10px;
            font-size: 12px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.03em;
            color: var(--text);
        }

        .legend {
            display: flex;
            gap: 12px;
            margin-top: 6px;
            font-size: 11px;
            color: var(--muted);
        }

        .legend-dot {
            display: inline-block;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            margin-right: 4px;
            vertical-align: middle;
        }

        .bar-row {
            margin-bottom: 10px;
        }

        .bar-row:last-child {
            margin-bottom: 0;
        }

        .bar-meta {
            display: flex;
            justify-content: space-between;
            font-size: 11px;
            margin-bottom: 3px;
        }

        .bar-track {
            height: 8px;
            background: #f3f4f6;
            border-radius: 4px;
            overflow: hidden;
        }

        .bar-fill {
            height: 100%;
            border-radius: 4px;
        }

        @page {
            size: A4 portrait;
            margin: 12mm;
        }

        @media print {
            body {
                padding: 0;
                background: #fff;
            }
            .toolbar {
                display: none !important;
            }
            .page {
                max-width: 100%;
                padding: 0;
                box-shadow: none;
                border-radius: 0;
            }
        }
    </style>
</head>
<body>
    @php
        $summary = $report['summary'];
        $comparison = $report['comparison'];
        $currency = $report['currency'];
        $isProfit = $summary['net_profit'] >= 0;
    @endphp

    <div class="toolbar">
        <span style="color: var(--muted); font-size: 12px;">
            Print-ready view · Use your browser's "Save as PDF" destination to export.
        </span>
        <div class="toolbar-actions">
            <button type="button" class="btn btn-primary" onclick="window.print()">
                Print / Save PDF
            </button>
            <button type="button" class="btn" onclick="window.close()">
                Close
            </button>
        </div>
    </div>

    <div class="page">
        <div class="header">
            <div>
                @php
                    $logoUrl = file_exists(public_path('storage/branding/dark_logo.png'))
                        ? asset('storage/branding/dark_logo.png')
                        : asset('images/maidora-svg-logo-set/maidora-svg-set/maidora-logo-dark.svg');
                @endphp
                <img src="{{ $logoUrl }}" alt="Maidora" class="brand-logo">
                <h1>Finance Report</h1>
                <p>Revenue, worker payouts, discounts, refunds, and net profit statement.</p>
            </div>
            <div class="meta">
                <div><strong>Period:</strong> {{ $from }} to {{ $to }}</div>
                <div><strong>Zone:</strong> {{ $zoneName }}</div>
                <div><strong>Compared vs:</strong> {{ $comparison['prev_from'] }} to {{ $comparison['prev_to'] }}</div>
                <div><strong>Generated:</strong> {{ format_datetime(now()) }}</div>
            </div>
        </div>

        <div class="kpi-grid">
            <div class="kpi">
                <div class="kpi-label">Gross Collected (GMV)</div>
                <div class="kpi-value num">{{ format_money($summary['gross_collected'], $currency) }}</div>
                <div class="kpi-sub">Bookings &amp; packs</div>
            </div>
            <div class="kpi">
                <div class="kpi-label">Net Revenue</div>
                <div class="kpi-value num">{{ format_money($summary['net_revenue'], $currency) }}</div>
                <div class="kpi-sub">
                    @if ($comparison['net_revenue_change_pct'] !== null)
                        {{ $comparison['net_revenue_change_pct'] >= 0 ? '+' : '' }}{{ number_format($comparison['net_revenue_change_pct'], 1) }}% vs prev
                    @else
                        After tax &amp; refunds
                    @endif
                </div>
            </div>
            <div class="kpi">
                <div class="kpi-label">Total Costs</div>
                <div class="kpi-value num text-red">{{ format_money($summary['total_cost'], $currency) }}</div>
                <div class="kpi-sub">
                    @if ($comparison['total_cost_change_pct'] !== null)
                        {{ $comparison['total_cost_change_pct'] >= 0 ? '+' : '' }}{{ number_format($comparison['total_cost_change_pct'], 1) }}% vs prev
                    @else
                        Worker &amp; promo spend
                    @endif
                </div>
            </div>
            <div class="kpi {{ $isProfit ? 'profit' : 'loss' }}">
                <div class="kpi-label">Net Profit / (Loss)</div>
                <div class="kpi-value num {{ $isProfit ? 'text-emerald' : 'text-red' }}">{{ format_money($summary['net_profit'], $currency) }}</div>
                <div class="kpi-sub">{{ $summary['margin_percent'] }}% margin</div>
            </div>
        </div>

        @php
            $dailySeries = $report['daily_series'] ?? [];
            $seriesCount = count($dailySeries);
            $maxVal = 1.0;
            $minVal = 0.0;
            foreach ($dailySeries as $pt) {
                $maxVal = max($maxVal, (float) $pt['revenue'], (float) $pt['cost'], (float) $pt['profit']);
                $minVal = min($minVal, (float) $pt['profit']);
            }
            $range = max(1.0, $maxVal - $minVal);
            $svgW = 460;
            $svgH = 140;
            $padX = 8;
            $padY = 10;
            $plotW = $svgW - ($padX * 2);
            $plotH = $svgH - ($padY * 2);

            $makePoints = function (string $key) use ($dailySeries, $seriesCount, $minVal, $range, $padX, $padY, $plotW, $plotH): string {
                if ($seriesCount === 0) {
                    return '';
                }
                $coords = [];
                foreach ($dailySeries as $idx => $pt) {
                    $x = $seriesCount > 1
                        ? $padX + ($idx / ($seriesCount - 1)) * $plotW
                        : $padX + ($plotW / 2);
                    $val = (float) ($pt[$key] ?? 0);
                    $y = $padY + $plotH - (($val - $minVal) / $range) * $plotH;
                    $coords[] = round($x, 1).','.round($y, 1);
                }
                return implode(' ', $coords);
            };

            $costItems = [
                ['label' => 'Shift Pay', 'amount' => (float) $summary['worker_shift_cost'], 'color' => '#3b82f6'],
                ['label' => 'Booking Bonus', 'amount' => (float) $summary['worker_booking_cost'], 'color' => '#8b5cf6'],
                ['label' => 'Discounts', 'amount' => (float) $summary['discounts_total'], 'color' => '#f59e0b'],
                ['label' => 'Referrals', 'amount' => (float) $summary['referral_cost'], 'color' => '#ec4899'],
            ];
            $totalCostForChart = max(0.0, array_sum(array_column($costItems, 'amount')));
        @endphp

        <div class="charts-grid">
            <div class="chart-card">
                <div class="chart-title">Daily Revenue vs Cost vs Profit</div>
                @if ($seriesCount > 0)
                    <svg viewBox="0 0 {{ $svgW }} {{ $svgH }}" width="100%" height="140" role="img" aria-label="Daily Revenue vs Cost vs Profit">
                        @for ($i = 0; $i <= 3; $i++)
                            @php $gy = $padY + ($i / 3) * $plotH; @endphp
                            <line x1="{{ $padX }}" y1="{{ $gy }}" x2="{{ $svgW - $padX }}" y2="{{ $gy }}" stroke="#e5e7eb" stroke-dasharray="3 3" stroke-width="1" />
                        @endfor
                        <polyline fill="none" stroke="#10b981" stroke-width="2" stroke-linejoin="round" points="{{ $makePoints('revenue') }}" />
                        <polyline fill="none" stroke="#ef4444" stroke-width="2" stroke-linejoin="round" points="{{ $makePoints('cost') }}" />
                        <polyline fill="none" stroke="#3b82f6" stroke-width="2" stroke-linejoin="round" points="{{ $makePoints('profit') }}" />
                    </svg>
                    <div class="legend">
                        <span><span class="legend-dot" style="background:#10b981"></span>Revenue</span>
                        <span><span class="legend-dot" style="background:#ef4444"></span>Cost</span>
                        <span><span class="legend-dot" style="background:#3b82f6"></span>Profit</span>
                    </div>
                @else
                    <p style="color: var(--muted); font-size: 11px; margin: 24px 0;">No daily activity for this period.</p>
                @endif
            </div>

            <div class="chart-card">
                <div class="chart-title">Cost Breakdown</div>
                @foreach ($costItems as $item)
                    @php
                        $pct = $totalCostForChart > 0 ? ($item['amount'] / $totalCostForChart) * 100 : 0;
                    @endphp
                    <div class="bar-row">
                        <div class="bar-meta">
                            <span><span class="legend-dot" style="background:{{ $item['color'] }}"></span>{{ $item['label'] }}</span>
                            <span class="num">{{ format_money($item['amount'], $currency) }} ({{ number_format($pct, 0) }}%)</span>
                        </div>
                        <div class="bar-track">
                            <div class="bar-fill" style="width: {{ min(100, max(0, $pct)) }}%; background: {{ $item['color'] }};"></div>
                        </div>
                    </div>
                @endforeach
            </div>
        </div>

        <div class="section">
            <h2>Finance Statement</h2>
            <table>
                <thead>
                    <tr>
                        <th>Line Item</th>
                        <th class="text-right">Amount ({{ $currency }})</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Bookings Revenue</td>
                        <td class="text-right num">{{ format_money($summary['bookings_revenue'], $currency) }}</td>
                    </tr>
                    <tr>
                        <td>Service Packs Revenue</td>
                        <td class="text-right num">{{ format_money($summary['packs_revenue'], $currency) }}</td>
                    </tr>
                    <tr class="bold">
                        <td>Gross Collected (GMV)</td>
                        <td class="text-right num">{{ format_money($summary['gross_collected'], $currency) }}</td>
                    </tr>
                    <tr>
                        <td>Tax Collected (Pass-thru)</td>
                        <td class="text-right num text-red">-{{ format_money($summary['tax_collected'], $currency) }}</td>
                    </tr>
                    <tr>
                        <td>Refunds Issued</td>
                        <td class="text-right num text-red">-{{ format_money($summary['refunds_total'], $currency) }}</td>
                    </tr>
                    <tr class="bold">
                        <td>Net Revenue</td>
                        <td class="text-right num">{{ format_money($summary['net_revenue'], $currency) }}</td>
                    </tr>
                    <tr>
                        <td>Worker Shift Earnings</td>
                        <td class="text-right num text-red">-{{ format_money($summary['worker_shift_cost'], $currency) }}</td>
                    </tr>
                    <tr>
                        <td>Worker Booking Bonuses</td>
                        <td class="text-right num text-red">-{{ format_money($summary['worker_booking_cost'], $currency) }}</td>
                    </tr>
                    <tr>
                        <td>Coupon Discounts</td>
                        <td class="text-right num text-red">-{{ format_money($summary['discounts_total'], $currency) }}</td>
                    </tr>
                    <tr>
                        <td>Referral Rewards</td>
                        <td class="text-right num text-red">-{{ format_money($summary['referral_cost'], $currency) }}</td>
                    </tr>
                    <tr class="bold">
                        <td>Total Costs</td>
                        <td class="text-right num text-red">-{{ format_money($summary['total_cost'], $currency) }}</td>
                    </tr>
                    <tr class="{{ $isProfit ? 'total-profit' : 'total-loss' }}">
                        <td>Net Profit / (Loss)</td>
                        <td class="text-right num">{{ format_money($summary['net_profit'], $currency) }}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        @if (! empty($report['breakdown_by_zone']))
            <div class="section">
                <h2>Zone Breakdown</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Service Zone</th>
                            <th class="text-right">Revenue</th>
                            <th class="text-right">Worker Cost</th>
                            <th class="text-right">Profit</th>
                            <th class="text-right">Margin</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($report['breakdown_by_zone'] as $zone)
                            <tr>
                                <td>{{ $zone['zone_name'] }}</td>
                                <td class="text-right num">{{ format_money($zone['revenue'], $currency) }}</td>
                                <td class="text-right num text-red">{{ format_money($zone['worker_cost'], $currency) }}</td>
                                <td class="text-right num {{ $zone['profit'] >= 0 ? 'text-emerald' : 'text-red' }}">{{ format_money($zone['profit'], $currency) }}</td>
                                <td class="text-right num">{{ number_format($zone['margin_percent'], 1) }}%</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        @endif

        @if (! empty($report['daily_series']))
            <div class="section">
                <h2>Daily Breakdown</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th class="text-right">Revenue</th>
                            <th class="text-right">Cost</th>
                            <th class="text-right">Profit</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($report['daily_series'] as $day)
                            <tr>
                                <td>{{ $day['date'] }}</td>
                                <td class="text-right num">{{ format_money($day['revenue'], $currency) }}</td>
                                <td class="text-right num text-red">{{ format_money($day['cost'], $currency) }}</td>
                                <td class="text-right num {{ $day['profit'] >= 0 ? 'text-emerald' : 'text-red' }}">{{ format_money($day['profit'], $currency) }}</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        @endif

        <div class="footer">
            <span>Maidora Admin · Finance Report</span>
            <span>Currency: {{ $currency }}</span>
        </div>
    </div>
</body>
</html>
