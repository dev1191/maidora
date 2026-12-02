<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Settings\AppearanceSettings;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AppearanceController extends Controller
{
    public function edit(AppearanceSettings $settings): Response
    {
        return Inertia::render('settings/appearance', [
            'appearance' => [
                'primary_color' => $settings->primary_color,
                'secondary_color' => $settings->secondary_color,
                'radius' => $settings->radius,
                'theme' => $settings->theme,
            ],
        ]);
    }

    public function update(Request $request, AppearanceSettings $settings): RedirectResponse
    {
        $validated = $request->validate([
            'primary_color' => ['required', 'string', 'regex:/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/'],
            'secondary_color' => ['required', 'string', 'regex:/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/'],
            'radius' => ['required', 'string', 'in:0rem,0.25rem,0.5rem,0.625rem,0.75rem,1rem'],
            'theme' => ['required', 'string', 'in:light,dark,system'],
        ]);

        $settings->primary_color = (string) $validated['primary_color'];
        $settings->secondary_color = (string) $validated['secondary_color'];
        $settings->radius = (string) $validated['radius'];
        $settings->theme = (string) $validated['theme'];
        $settings->save();

        return back()->with('success', 'Appearance settings updated.');
    }
}
