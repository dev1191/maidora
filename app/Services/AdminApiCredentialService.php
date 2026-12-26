<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\ApiCredential;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class AdminApiCredentialService
{
    /**
     * @param  array<string, mixed>  $validated
     */
    public function upsert(string $provider, array $validated, User $actor, ?UploadedFile $uploadedFile = null): ApiCredential
    {
        $normalizedProvider = strtolower(trim($provider));
        $existing = ApiCredential::forProvider($normalizedProvider);
        $credentials = $existing->credentials ?? [];
        $filePath = $existing?->file_path;
        $meta = $existing->meta ?? [];

        if ($uploadedFile !== null) {
            $rawJson = (string) file_get_contents($uploadedFile->getRealPath());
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
                    'file_name' => $uploadedFile->getClientOriginalName(),
                ];
            } else {
                $meta = [
                    'file_name' => $uploadedFile->getClientOriginalName(),
                ];
            }

            if ($filePath !== null && Storage::disk('local')->exists($filePath)) {
                Storage::disk('local')->delete($filePath);
            }

            $filePath = $uploadedFile->storeAs(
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

        return ApiCredential::query()->updateOrCreate(
            ['provider' => $normalizedProvider],
            [
                'name' => $validated['name'],
                'description' => $validated['description'] ?? $existing?->description,
                'credentials' => $credentials,
                'file_path' => $filePath,
                'is_active' => (bool) ($validated['is_active'] ?? ($existing->is_active ?? false)),
                'meta' => $meta,
                'updated_by' => $actor->id,
            ],
        );
    }

    public function destroy(string $provider): void
    {
        $credential = ApiCredential::forProvider(strtolower(trim($provider)));
        if ($credential === null) {
            return;
        }

        if ($credential->file_path !== null && Storage::disk('local')->exists($credential->file_path)) {
            Storage::disk('local')->delete($credential->file_path);
        }

        $credential->delete();
    }
}
