<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Identity\Actions\DeleteAccountAction;
use App\Enums\UserStatus;
use App\Http\Requests\Api\V1\UpdateMeRequest;
use App\Http\Resources\Api\V1\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class MeController extends ApiController
{
    public function show(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $user->load(['customerProfile', 'workerProfile']);

        return $this->success(UserResource::make($user));
    }

    public function update(UpdateMeRequest $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();

        DB::transaction(function () use ($user, $validated): void {
            $userAttributes = [];

            if (array_key_exists('name', $validated)) {
                $userAttributes['name'] = $validated['name'];
            }

            if (array_key_exists('email', $validated)) {
                $userAttributes['email'] = $validated['email'];
                if ($validated['email'] !== $user->email) {
                    $userAttributes['email_verified_at'] = null;
                }
            }

            if (array_key_exists('locale', $validated)) {
                $userAttributes['locale'] = $validated['locale'];
            }

            if ($userAttributes !== []) {
                $user->update($userAttributes);
            }

            if (array_key_exists('display_name', $validated) || array_key_exists('preferences', $validated)) {
                $profile = $user->customerProfile ?? CustomerProfile::query()->create([
                    'user_id' => $user->id,
                ]);

                $profile->update([
                    'display_name' => $validated['display_name'] ?? $profile->display_name,
                    'preferences' => $validated['preferences'] ?? $profile->preferences,
                ]);
            }
        });

        return $this->success(UserResource::make($user->fresh(['customerProfile', 'workerProfile']) ?? $user));
    }

    public function destroy(Request $request, DeleteAccountAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $action->execute($user);

        return $this->success([
            'deleted' => true,
            'status' => UserStatus::Deleted->value,
        ]);
    }
}
