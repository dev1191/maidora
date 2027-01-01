<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Catalog\Models\ServicePack;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminServicePackController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('catalog.view');

        $packs = ServicePack::query()
            ->orderBy('price')
            ->get()
            ->map(fn (ServicePack $pack): array => [
                'id' => $pack->id,
                'name' => $pack->name,
                'name_translations' => $pack->getTranslations('name'),
                'description' => $pack->description,
                'description_translations' => $pack->getTranslations('description'),
                'visit_count' => $pack->visit_count,
                'duration_minutes' => $pack->duration_minutes,
                'validity_days' => $pack->validity_days,
                'price' => $pack->price,
                'original_price' => $pack->original_price,
                'is_active' => $pack->is_active,
            ]);

        return Inertia::render('admin/packs/index', [
            'packs' => $packs,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Gate::authorize('catalog.manage');

        $validated = $request->validate([
            'name' => ['required', 'array'],
            'name.en' => ['required', 'string', 'max:120'],
            'name.hi' => ['nullable', 'string', 'max:120'],
            'description' => ['nullable', 'array'],
            'description.en' => ['nullable', 'string', 'max:500'],
            'description.hi' => ['nullable', 'string', 'max:500'],
            'visit_count' => ['required', 'integer', 'min:1'],
            'duration_minutes' => ['required', 'integer', 'min:15'],
            'validity_days' => ['required', 'integer', 'min:1'],
            'price' => ['required', 'integer', 'min:0'],
            'original_price' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        ServicePack::query()->create([
            ...$validated,
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ]);

        return back()->with('success', __('messages.service_pack.created'));
    }

    public function update(Request $request, ServicePack $pack): RedirectResponse
    {
        Gate::authorize('catalog.manage');

        $validated = $request->validate([
            'name' => ['required', 'array'],
            'name.en' => ['required', 'string', 'max:120'],
            'name.hi' => ['nullable', 'string', 'max:120'],
            'description' => ['nullable', 'array'],
            'description.en' => ['nullable', 'string', 'max:500'],
            'description.hi' => ['nullable', 'string', 'max:500'],
            'visit_count' => ['required', 'integer', 'min:1'],
            'duration_minutes' => ['required', 'integer', 'min:15'],
            'validity_days' => ['required', 'integer', 'min:1'],
            'price' => ['required', 'integer', 'min:0'],
            'original_price' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $pack->update([
            ...$validated,
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ]);

        return back()->with('success', __('messages.service_pack.updated'));
    }

    public function destroy(ServicePack $pack): RedirectResponse
    {
        Gate::authorize('catalog.manage');

        $pack->delete();

        return back()->with('success', __('messages.service_pack.deleted'));
    }
}
