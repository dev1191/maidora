<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ApiCredential;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class AdminApiCredentialController extends Controller
{
    public function upsert(Request $request, string $provider): RedirectResponse
    {
        Gate::authorize('settings.manage');

        $normalizedProvider = strtolower(trim($provider));

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:255'],
            'is_active' => ['nullable', 'boolean'],
            'credentials_file' => ['nullable', 'file', 'mimes:json,txt', 'max:512'],
            'credentials' => ['nullable', 'array'],
        ]);

        $existing = ApiCredential::forProvider($normalizedProvider);
        $credentials = $existing?->credentials ?? [];
        $filePath = $existing?->file_path;
        $meta = $existing?->meta ?? [];

        if ($request->hasFile('credentials_file')) {
            $uploaded = $request->file('credentials_file');
            $rawJson = (string) file_get_contents($uploaded->getRealPath());
            $decoded = json_decode($rawJson, true);

            if (! is_array($decoded)) {
                throw ValidationException::withMessages([
                    'credentials_file' => 'The uploaded file is not valid JSON.',
                ]);
            }

            if ($normalizedProvider === 'firebase') {
                if (
                    ($decoded['type'] ?? null) !== 'service_account'
                    || empty($decoded['project_id'])
                    || empty($decoded['private_key'])
                    || empty($decoded['client_email'])
                ) {
                    throw ValidationException::withMessages([
                        'credentials_file' => 'Firebase JSON must be a valid service_account file containing project_id, client_email, and private_key.',
                    ]);
                }

                $meta = [
                    'project_id' => (string) $decoded['project_id'],
                    'client_email' => (string) $decoded['client_email'],
                    'file_name' => $uploaded->getClientOriginalName(),
                ];
            } else {
                $meta = [
                    'file_name' => $uploaded->getClientOriginalName(),
                ];
            }

            if ($filePath !== null && Storage::disk('local')->exists($filePath)) {
                Storage::disk('local')->delete($filePath);
            }

            $filePath = $uploaded->storeAs(
                "credentials/{$normalizedProvider}",
                'service-account.json',
                'local',
            );

            $credentials = $decoded;
        } elseif (isset($validated['credentials']) && is_array($validated['credentials'])) {
            $filtered = array_filter(
                $validated['credentials'],
                static fn (mixed $v): bool => $v !== null && $v !== '',
            );
            $credentials = [...$credentials, ...$filtered];
        }

        /** @var User $actor */
        $actor = $request->user();

        ApiCredential::query()->updateOrCreate(
            ['provider' => $normalizedProvider],
            [
                'name' => $validated['name'],
                'description' => $validated['description'] ?? $existing?->description,
                'credentials' => $credentials,
                'file_path' => $filePath,
                'is_active' => (bool) ($validated['is_active'] ?? ($existing?->is_active ?? false)),
                'meta' => $meta,
                'updated_by' => $actor->id,
            ],
        );

        return back()->with('success', 'API credentials saved.');
    }

    public function destroy(string $provider): RedirectResponse
    {
        Gate::authorize('settings.manage');

        $credential = ApiCredential::forProvider(strtolower(trim($provider)));
        if ($credential !== null) {
            if ($credential->file_path !== null && Storage::disk('local')->exists($credential->file_path)) {
                Storage::disk('local')->delete($credential->file_path);
            }
            $credential->delete();
        }

        return back()->with('success', 'API credentials removed.');
    }
}
