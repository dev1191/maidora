<?php

namespace App\Http\Resources\Api\V1;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Carbon;

/**
 * @mixin User
 */
class UserResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'phone' => $this->phone,
            'phone_verified_at' => $this->phone_verified_at?->toIso8601String(),
            'email' => $this->email,
            'avatar' => $this->avatar,
            'locale' => $this->locale
                ?? ($request->getPreferredLanguage(['en', 'hi']) ?: 'en'),
            'marketing_consent' => (bool) $this->marketing_consent,
            'marketing_consent_at' => $this->marketing_consent_at !== null
                ? Carbon::parse($this->marketing_consent_at)->toIso8601String()
                : null,
            'status' => $this->status->value,
            'customer_profile' => $this->whenLoaded('customerProfile', fn (): ?array => $this->customerProfile ? [
                'id' => $this->customerProfile->id,
                'display_name' => $this->customerProfile->display_name,
                'preferences' => $this->customerProfile->preferences ?? [],
            ] : null),
            'worker_profile' => $this->whenLoaded('workerProfile', fn (): ?array => $this->workerProfile ? [
                'id' => $this->workerProfile->id,
                'worker_code' => $this->workerProfile->worker_code,
                'display_name' => $this->workerProfile->display_name,
                'approval_status' => $this->workerProfile->approval_status->value,
                'availability_status' => $this->workerProfile->availability_status->value,
            ] : null),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
