<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Monthly Statement - {{ $month }}</title>
    <style>
        :root {
            --ink: #111827;
            --muted: #4b5563;
            --subtle: #6b7283;
            --border: #e5e7eb;
            --surface: #f9fafb;
            --brand: {{ $primaryColor ?? '#14532d' }};
            --font-sans: DejaVu Sans, sans-serif;
        }
        * { box-sizing: border-box; }
        body {
            font-family: var(--font-sans);
            font-size: 12px;
            line-height: 1.5;
            color: var(--ink);
            margin: 0;
            padding: 36px 40px;
        }
        .layout-table { width: 100%; border-collapse: collapse; }
        .top-bar { border-bottom: 2px solid var(--brand); padding-bottom: 18px; margin-bottom: 24px; }
        .brand-name { font-size: 22px; font-weight: bold; color: var(--brand); margin: 0 0 4px 0; }
        .brand-contact { font-size: 11px; color: var(--muted); }
        .doc-title { font-size: 20px; font-weight: bold; color: var(--ink); text-align: right; margin: 0 0 4px 0; }
        .doc-meta { font-size: 11px; color: var(--muted); text-align: right; }
        .info-grid { margin-bottom: 26px; }
        .info-label { font-size: 11px; font-weight: bold; color: var(--subtle); margin-bottom: 4px; }
        .info-value { font-size: 12px; color: var(--ink); }
        .items-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        .items-table th {
            background-color: var(--surface);
            color: var(--muted);
            font-size: 11px;
            font-weight: bold;
            padding: 10px 12px;
            border-top: 1px solid var(--border);
            border-bottom: 1px solid var(--border);
            text-align: left;
        }
        .items-table td {
            padding: 10px 12px;
            border-bottom: 1px solid var(--border);
            vertical-align: top;
        }
        .right { text-align: right !important; }
        .totals-wrap { width: 280px; margin-left: auto; }
        .totals-table { width: 100%; border-collapse: collapse; }
        .totals-table td { padding: 5px 8px; font-size: 12px; color: var(--muted); }
        .totals-table .grand td {
            border-top: 2px solid var(--ink);
            padding-top: 10px;
            font-size: 14px;
            font-weight: bold;
            color: var(--ink);
        }
        .footer {
            margin-top: 40px;
            padding-top: 14px;
            border-top: 1px solid var(--border);
            font-size: 11px;
            color: var(--subtle);
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="top-bar">
        <table class="layout-table">
            <tr>
                <td style="vertical-align: top;">
                    <div class="brand-name">{{ $platformName }}</div>
                    <div class="brand-contact">{{ $supportEmail }}</div>
                    <div class="brand-contact">{{ $supportPhone }}</div>
                </td>
                <td style="vertical-align: top;">
                    <div class="doc-title">Monthly Statement</div>
                    <div class="doc-meta">Period: {{ $month }}</div>
                    <div class="doc-meta">Worker: {{ $worker->name ?? 'Worker' }}</div>
                </td>
            </tr>
        </table>
    </div>

    <div class="info-grid">
        <table class="layout-table">
            <tr>
                <td style="width: 50%; vertical-align: top;">
                    <div class="info-label">Worker</div>
                    <div class="info-value"><strong>{{ $workerProfile->display_name ?? $worker->name }}</strong></div>
                    <div class="info-value">Worker Code: {{ $workerProfile->worker_code ?? 'N/A' }}</div>
                </td>
                <td style="width: 50%; vertical-align: top; text-align: right;">
                    <div class="info-label">Statement Period</div>
                    <div class="info-value">{{ $startDate->format('M d, Y') }} - {{ $endDate->format('M d, Y') }}</div>
                    <div class="info-value">Currency: {{ $currency }}</div>
                </td>
            </tr>
        </table>
    </div>

    <table class="items-table">
        <thead>
            <tr>
                <th>Date</th>
                <th>Description</th>
                <th class="right">Gross</th>
                <th class="right">Net</th>
                <th class="right">Paid</th>
            </tr>
        </thead>
        <tbody>
        @foreach($statements as $statement)
            <tr>
                <td>{{ $statement->earning_date->format('M d, Y') }}</td>
                <td>{{ $statement->entries_count }} earning entry{{ $statement->entries_count != 1 ? 's' : '' }}</td>
                <td class="right">{{ $currency }} {{ number_format((float) $statement->gross_minor / 100, 2) }}</td>
                <td class="right">{{ $currency }} {{ number_format((float) $statement->net_minor / 100, 2) }}</td>
                <td class="right">{{ $currency }} {{ number_format((float) $statement->paid_minor / 100, 2) }}</td>
            </tr>
        @endforeach
        </tbody>
    </table>

    <div class="totals-wrap">
        <table class="totals-table">
            <tr>
                <td>Total Gross</td>
                <td class="right">{{ $currency }} {{ number_format((float) $summary['gross_minor'] / 100, 2) }}</td>
            </tr>
            <tr>
                <td>Total Net</td>
                <td class="right">{{ $currency }} {{ number_format((float) $summary['net_minor'] / 100, 2) }}</td>
            </tr>
            <tr class="grand">
                <td>Total Paid</td>
                <td class="right">{{ $currency }} {{ number_format((float) $summary['paid_minor'] / 100, 2) }}</td>
            </tr>
        </table>
    </div>

    <div class="footer">
        This statement is generated by {{ $platformName }}. For support, contact {{ $supportEmail }}.
    </div>
</body>
</html>
