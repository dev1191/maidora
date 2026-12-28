<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Invoice #{{ $booking->booking_number }}</title>
    <style>
        :root {
            --ink: #111827;
            --muted: #4b5563;
            --subtle: #6b7280;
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
        .invoice-title { font-size: 20px; font-weight: bold; color: var(--ink); text-align: right; margin: 0 0 4px 0; }
        .invoice-meta { font-size: 11px; color: var(--muted); text-align: right; }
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
                    @if(!empty($logoDataUri))
                        <img src="{{ $logoDataUri }}" alt="{{ $platformName }}" style="height: 36px; width: auto; margin-bottom: 6px; display: block;">
                    @else
                        <div class="brand-name">{{ $platformName }}</div>
                    @endif
                    <div class="brand-contact">{{ $supportEmail }}</div>
                    <div class="brand-contact">{{ $supportPhone }}</div>
                </td>
                <td style="vertical-align: top;">
                    <div class="invoice-title">Invoice #{{ $booking->booking_number }}</div>
                    <div class="invoice-meta">Issued {{ $booking->created_at?->format('M d, Y') ?? now()->format('M d, Y') }}</div>
                    <div class="invoice-meta">Status: {{ ucfirst($booking->status->value) }} / {{ ucfirst($booking->payment_status->value) }}</div>
                </td>
            </tr>
        </table>
    </div>

    <div class="info-grid">
        <table class="layout-table">
            <tr>
                <td style="width: 55%; vertical-align: top;">
                    <div class="info-label">Billed to</div>
                    <div class="info-value"><strong>{{ $booking->customer?->name ?? 'Customer' }}</strong></div>
                    @if($booking->customer?->phone)
                        <div class="info-value">{{ $booking->customer->phone }}</div>
                    @endif
                    @if(!empty($booking->address_snapshot['address_text']))
                        <div class="info-value">{{ $booking->address_snapshot['address_text'] }}</div>
                    @endif
                </td>
                <td style="width: 45%; vertical-align: top; text-align: right;">
                    <div class="info-label">Service details</div>
                    <div class="info-value">Type: {{ ucfirst(str_replace('_', ' ', $booking->booking_type->value)) }}</div>
                    <div class="info-value">Duration: {{ format_duration($booking->duration_minutes) }}</div>
                    @if($booking->scheduled_start_at)
                        <div class="info-value">Scheduled: {{ $booking->scheduled_start_at->format('M d, Y H:i') }}</div>
                    @endif
                </td>
            </tr>
        </table>
    </div>

    <table class="items-table">
        <thead>
            <tr>
                <th>Service item</th>
                <th>Category</th>
                <th class="right">Qty</th>
                <th class="right">Amount</th>
            </tr>
        </thead>
        <tbody>
            @foreach($booking->items as $item)
                <tr>
                    <td><strong>{{ $item->name_snapshot }}</strong></td>
                    <td>{{ ucfirst($item->item_type->value) }}</td>
                    <td class="right">{{ $item->quantity }}</td>
                    <td class="right">{{ format_money($item->total_price, $booking->currency) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <div class="totals-wrap">
        <table class="totals-table">
            <tr>
                <td>Subtotal</td>
                <td class="right">{{ format_money($booking->subtotal, $booking->currency) }}</td>
            </tr>
            @if((float) $booking->addon_total > 0)
                <tr>
                    <td>Add-ons</td>
                    <td class="right">{{ format_money($booking->addon_total, $booking->currency) }}</td>
                </tr>
            @endif
            @if((float) ($booking->pricing_snapshot['platform_fee'] ?? 0) > 0)
                <tr>
                    <td>Platform Fee</td>
                    <td class="right">{{ format_money($booking->pricing_snapshot['platform_fee'], $booking->currency) }}</td>
                </tr>
            @endif
            @if((float) $booking->discount_total > 0)
                <tr>
                    <td>Discount</td>
                    <td class="right">-{{ format_money($booking->discount_total, $booking->currency) }}</td>
                </tr>
            @endif
            <tr>
                <td>
                    {{ $booking->pricing_snapshot['tax_label'] ?? $taxLabel }}
                    @if(isset($booking->pricing_snapshot['tax_rate']))
                        ({{ $booking->pricing_snapshot['tax_rate'] }}%)
                    @endif
                    @if(!empty($booking->pricing_snapshot['tax_mode']))
                        · {{ $booking->pricing_snapshot['tax_mode'] }}
                    @endif
                </td>
                <td class="right">{{ format_money($booking->tax_total, $booking->currency) }}</td>
            </tr>
            <tr class="grand">
                <td>Total</td>
                <td class="right">{{ format_money($booking->total_amount, $booking->currency) }}</td>
            </tr>
        </table>
    </div>

    <div class="footer">
        Thank you for choosing {{ $platformName }}. For support, contact {{ $supportEmail }}.
    </div>
</body>
</html>
