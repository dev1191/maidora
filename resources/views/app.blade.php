@php
    $themeMode = $appearance ?? 'system';
    $primaryColor = '#14532d';
    $secondaryColor = '#f4f4f5';
    $borderRadius = '0.625rem';
    $faviconUrl = null;

    try {
        $appearanceSettings = app(\App\Settings\AppearanceSettings::class);
        $themeMode = $appearanceSettings->theme ?: $themeMode;
        $primaryColor = $appearanceSettings->primary_color ?: $primaryColor;
        $secondaryColor = $appearanceSettings->secondary_color ?: $secondaryColor;
        $borderRadius = $appearanceSettings->radius ?: $borderRadius;

        $generalSettings = app(\App\Settings\GeneralSettings::class);
        if ($generalSettings->favicon) {
            $faviconUrl = \Illuminate\Support\Facades\Storage::disk('public')->url($generalSettings->favicon);
        }
    } catch (\Throwable) {
        // Fall back to defaults before settings table is migrated.
    }
@endphp
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => $themeMode == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $themeMode }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color before CSS loads --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        @if ($faviconUrl)
            <link rel="icon" href="{{ $faviconUrl }}">
        @else
            <link rel="icon" href="/favicon.ico" sizes="any">
            <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        @endif
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Epilogue:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])

        {{-- Dynamic theme tokens placed after Vite CSS so app.css defaults do not overwrite them --}}
        <style>
            :root,
            .dark {
                --primary: {{ $primaryColor }};
            }

            :root {
                --secondary: {{ $secondaryColor }};
                --radius: {{ $borderRadius }};
            }
        </style>
        <x-inertia::head>
            <title>{{ config('app.name', 'Laravel') }}</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
