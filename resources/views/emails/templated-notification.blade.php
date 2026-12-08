@php
    $general = app(\App\Settings\GeneralSettings::class);
    $appearance = app(\App\Settings\AppearanceSettings::class);
    $brandName = $general->platform_name ?: config('app.name', 'Maidora');
    $primaryColor = $appearance->primary_color ?: '#18181b';
    $logoUrl = filled($general->light_logo)
        ? \Illuminate\Support\Facades\Storage::disk('public')->url($general->light_logo)
        : null;
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $subject }}</title>
</head>
<body style="margin:0;padding:0;background-color:#f6f5f3;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;-webkit-font-smoothing:antialiased;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:40px 16px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background:#ffffff;border-radius:12px;border:1px solid #e5e4e0;overflow:hidden;">
                    <tr>
                        <td style="height:4px;background:{{ $primaryColor }};font-size:0;line-height:0;">&nbsp;</td>
                    </tr>
                    <tr>
                        <td style="padding:28px 32px 20px;border-bottom:1px solid #f0efec;">
                            @if ($logoUrl)
                                <img src="{{ $logoUrl }}" alt="{{ $brandName }}" style="display:block;max-height:36px;width:auto;">
                            @else
                                <span style="font-size:18px;font-weight:700;letter-spacing:-0.02em;color:#18181b;">{{ $brandName }}</span>
                            @endif
                            @if (filled($general->tagline))
                                <p style="margin:6px 0 0;font-size:12px;color:#71717a;">{{ $general->tagline }}</p>
                            @endif
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:32px;">
                            <h1 style="margin:0 0 16px;font-size:20px;line-height:1.35;font-weight:600;letter-spacing:-0.01em;color:#18181b;">{{ $subject }}</h1>
                            <div style="font-size:15px;line-height:1.65;color:#3f3f46;white-space:pre-line;">{{ $body }}</div>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:20px 32px;background:#fafaf9;border-top:1px solid #f0efec;font-size:12px;line-height:1.6;color:#71717a;">
                            @if (filled($general->support_email) || filled($general->support_phone))
                                <p style="margin:0 0 4px;">
                                    Need help?
                                    @if (filled($general->support_email))
                                        <a href="mailto:{{ $general->support_email }}" style="color:{{ $primaryColor }};text-decoration:underline;">{{ $general->support_email }}</a>
                                    @endif
                                    @if (filled($general->support_phone))
                                        <span> · {{ $general->support_phone }}</span>
                                    @endif
                                </p>
                            @endif
                            <p style="margin:0;">&copy; {{ date('Y') }} {{ $brandName }}. All rights reserved.</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
