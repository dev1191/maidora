<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminServicePackController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('catalog.view');

        return Inertia::render('admin/packs/index', [
            'packs' => DB::table('service_packs')->orderBy('price')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Gate::authorize('catalog.manage');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:500'],
            'visit_count' => ['required', 'integer', 'min:1'],
            'duration_minutes' => ['required', 'integer', 'min:15'],
            'validity_days' => ['required', 'integer', 'min:1'],
            'price' => ['required', 'integer', 'min:0'],
            'original_price' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        DB::table('service_packs')->insert([
            ...$validated,
            'is_active' => (bool) ($validated['is_active'] ?? true),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return back()->with('success', __('messages.service_pack.created'));
    }

    public function update(Request $request, int $pack): RedirectResponse
    {
        Gate::authorize('catalog.manage');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:500'],
            'visit_count' => ['required', 'integer', 'min:1'],
            'duration_minutes' => ['required', 'integer', 'min:15'],
            'validity_days' => ['required', 'integer', 'min:1'],
            'price' => ['required', 'integer', 'min:0'],
            'original_price' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        DB::table('service_packs')->where('id', $pack)->update([
            ...$validated,
            'is_active' => (bool) ($validated['is_active'] ?? true),
            'updated_at' => now(),
        ]);

        return back()->with('success', __('messages.service_pack.updated'));
    }

    public function destroy(int $pack): RedirectResponse
    {
        Gate::authorize('catalog.manage');

        DB::table('service_packs')->where('id', $pack)->delete();

        return back()->with('success', __('messages.service_pack.deleted'));
    }
}
