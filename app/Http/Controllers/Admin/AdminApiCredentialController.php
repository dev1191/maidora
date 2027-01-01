<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\AdminApiCredentialService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class AdminApiCredentialController extends Controller
{
    public function __construct(
        private readonly AdminApiCredentialService $credentialService,
    ) {}

    public function upsert(Request $request, string $provider): RedirectResponse
    {
        Gate::authorize('settings.manage');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:255'],
            'is_active' => ['nullable', 'boolean'],
            'credentials_file' => ['nullable', 'file', 'mimes:json,txt', 'max:512'],
            'credentials' => ['nullable', 'array'],
        ]);

        /** @var User $actor */
        $actor = $request->user();

        $this->credentialService->upsert(
            $provider,
            $validated,
            $actor,
            $request->file('credentials_file'),
        );

        return back()->with('success', __('messages.api_credential.saved'));
    }

    public function destroy(string $provider): RedirectResponse
    {
        Gate::authorize('settings.manage');

        $this->credentialService->destroy($provider);

        return back()->with('success', __('messages.api_credential.removed'));
    }
}
