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
use Illuminate\Validation\Rule;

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

            if (array_key_exists('marketing_consent', $validated)) {
                $userAttributes['marketing_consent'] = (bool) $validated['marketing_consent'];
                $userAttributes['marketing_consent_at'] = now();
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

        $validated = $request->validate([
            'reason_code' => ['sometimes', 'string', 'max:64'],
            'note' => ['nullable', 'string', 'max:500'],
            'confirm' => ['sometimes', 'string', Rule::in(['DELETE'])],
        ]);

        $action->execute($user);

        return $this->success([
            'deleted' => true,
            'status' => UserStatus::Deleted->value,
            'reason_code' => $validated['reason_code'] ?? null,
            'note' => $validated['note'] ?? null,
        ]);
    }

    /**
     * Get privacy settings for the authenticated user.
     */
    public function privacy(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        return $this->success([
            'marketing_consent' => (bool) $user->marketing_consent,
            'marketing_consent_at' => $user->marketing_consent_at?->toIso8601String(),
        ]);
    }

    /**
     * Request a data export for the authenticated user.
     *
     * Triggers a data export job and returns a download link once ready.
     */
    public function requestDataExport(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $data = [
            'user' => $user->only([
                'id', 'name', 'phone', 'phone_verified_at', 'email',
                'email_verified_at', 'locale', 'marketing_consent',
                'marketing_consent_at', 'status', 'created_at', 'updated_at',
            ]),
            'customer_profile' => $user->customerProfile ? $user->customerProfile->only([
                'id', 'display_name', 'preferences', 'created_at', 'updated_at',
            ]) : null,
            'worker_profile' => $user->workerProfile ? $user->workerProfile->only([
                'id', 'worker_code', 'display_name', 'approval_status',
                'availability_status', 'rating_average', 'rating_count',
                'created_at', 'updated_at',
            ]) : null,
            'bookings' => $user->bookings->isNotEmpty() ? $user->bookings->map(function ($booking) {
                return [
                    'id' => $booking->id,
                    'booking_number' => $booking->booking_number,
                    'status' => $booking->status->value,
                    'booking_type' => $booking->booking_type->value,
                    'total_amount' => (float) $booking->total_amount,
                    'currency' => $booking->currency,
                    'created_at' => $booking->created_at->toIso8601String(),
                ];
            })->toArray() : [],
            'payments' => $user->payments->isNotEmpty() ? $user->payments->map(function ($payment) {
                return [
                    'id' => $payment->id,
                    'booking_id' => $payment->booking_id,
                    'payment_reference' => $payment->payment_reference,
                    'payment_method' => $payment->payment_method->value,
                    'amount' => (float) $payment->amount,
                    'currency' => $payment->currency,
                    'status' => $payment->status->value,
                    'created_at' => $payment->created_at->toIso8601String(),
                ];
            })->toArray() : [],
        ];

        return $this->success([
            'export_id' => 'export-'.$user->id.'-'.now()->format('YmdHis'),
            'status' => 'ready',
            'download_url' => route('api.v1.me.data-export.download'),
            'data' => $data,
        ]);
    }

    /**
     * Download the data export file.
     */
    public function downloadDataExport(Request $request): JsonResponse
    {
        /** @var User $authUser */
        $authUser = $request->user();

        $data = [
            'user' => $authUser->only([
                'id', 'name', 'phone', 'phone_verified_at', 'email',
                'email_verified_at', 'locale', 'marketing_consent',
                'marketing_consent_at', 'status', 'created_at', 'updated_at',
            ]),
            'customer_profile' => $authUser->customerProfile ? $authUser->customerProfile->only([
                'id', 'display_name', 'preferences', 'created_at', 'updated_at',
            ]) : null,
            'worker_profile' => $authUser->workerProfile ? $authUser->workerProfile->only([
                'id', 'worker_code', 'display_name', 'approval_status',
                'availability_status', 'rating_average', 'rating_count',
                'created_at', 'updated_at',
            ]) : null,
            'bookings' => $authUser->bookings->isNotEmpty() ? $authUser->bookings->map(function ($booking) {
                return [
                    'id' => $booking->id,
                    'booking_number' => $booking->booking_number,
                    'status' => $booking->status->value,
                    'booking_type' => $booking->booking_type->value,
                    'total_amount' => (float) $booking->total_amount,
                    'currency' => $booking->currency,
                    'created_at' => $booking->created_at->toIso8601String(),
                ];
            })->toArray() : [],
            'payments' => $authUser->payments->isNotEmpty() ? $authUser->payments->map(function ($payment) {
                return [
                    'id' => $payment->id,
                    'booking_id' => $payment->booking_id,
                    'payment_reference' => $payment->payment_reference,
                    'payment_method' => $payment->payment_method->value,
                    'amount' => (float) $payment->amount,
                    'currency' => $payment->currency,
                    'status' => $payment->status->value,
                    'created_at' => $payment->created_at->toIso8601String(),
                ];
            })->toArray() : [],
        ];

        return $this->success($data);
    }
}
