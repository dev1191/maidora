<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin;

use App\Enums\RefundDestination;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreRefundRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('refunds.manage') ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'payment_id' => ['required', 'integer', 'exists:payments,id'],
            'amount' => ['required', 'numeric', 'min:0.01'],
            'destination' => ['required', Rule::enum(RefundDestination::class)],
            'reason' => ['required', 'string', 'max:255'],
        ];
    }
}
