<?php

namespace App\Http\Requests\Admin\Catalog;

use App\Domain\Catalog\Models\Campaign;
use App\Enums\CampaignChannel;
use App\Enums\CampaignStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveCampaignRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('campaigns.manage') ?? false;
    }

    protected function prepareForValidation(): void
    {
        if (is_string($this->input('code'))) {
            $this->merge([
                'code' => strtoupper(trim($this->input('code'))),
            ]);
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $campaign = $this->route('campaign');
        $campaignId = $campaign instanceof Campaign ? $campaign->id : $campaign;

        return [
            'name' => ['required', 'string', 'max:255'],
            'code' => [
                'required',
                'string',
                'max:64',
                'alpha_dash',
                Rule::unique('campaigns', 'code')->ignore($campaignId),
            ],
            'description' => ['nullable', 'string', 'max:1000'],
            'channel' => ['required', Rule::enum(CampaignChannel::class)],
            'status' => ['required', Rule::enum(CampaignStatus::class)],
            'audience_type' => ['required', 'string', 'in:all_customers,new_customers,repeat_customers,inactive_customers,all_workers,active_workers,inactive_workers,all_users'],
            'coupon_id' => ['nullable', 'integer', 'exists:coupons,id'],
            'subject' => ['nullable', 'string', 'max:255'],
            'message' => ['required', 'string', 'max:2000'],
            'starts_at' => ['nullable', 'date'],
            'ends_at' => ['nullable', 'date', 'after_or_equal:starts_at'],
            'zone_ids' => ['nullable', 'array'],
            'zone_ids.*' => ['integer', 'exists:service_zones,id'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'remove_image' => ['sometimes', 'boolean'],
        ];
    }
}
