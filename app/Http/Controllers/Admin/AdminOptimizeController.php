<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;

class AdminOptimizeController extends Controller
{
    public function __invoke(Request $request): RedirectResponse
    {
        Gate::authorize('settings.manage');

        $validated = $request->validate([
            'action' => ['required', 'string', Rule::in(['optimize', 'clear'])],
        ]);

        if ($validated['action'] === 'optimize') {
            Artisan::call('optimize');

            return back()->with('success', 'Application optimized and caches warmed.');
        }

        Artisan::call('optimize:clear');

        return back()->with('success', 'All application caches cleared.');
    }
}
