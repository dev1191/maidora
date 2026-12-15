<?php

namespace App\Http\Requests\Api\V1;

use App\Domain\Booking\Models\BookingConversation;
use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreBookingChatMessageRequest extends FormRequest
{
    public function authorize(): bool
    {
        $conversation = $this->route('conversation');
        $user = $this->user();

        return $conversation instanceof BookingConversation
            && $user instanceof User
            && $conversation->isParticipant($user)
            && $conversation->canSendMessages();
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'type' => ['sometimes', 'in:text,image,file'],
            'body' => ['required_without_all:images,attachments', 'nullable', 'string', 'max:3000'],
            'images' => ['required_without_all:body,attachments', 'nullable', 'array', 'max:5'],
            'images.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:10240'],
            'attachments' => ['required_without_all:body,images', 'nullable', 'array', 'max:5'],
            'attachments.*' => ['file', 'mimes:jpg,jpeg,png,pdf', 'max:10240'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'body.required_without' => 'A message or at least one image is required.',
            'images.required_without' => 'A message or at least one image is required.',
        ];
    }
}
