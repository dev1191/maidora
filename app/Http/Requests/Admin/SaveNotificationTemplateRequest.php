<?php

namespace App\Http\Requests\Admin;

use App\Domain\Notification\Models\NotificationTemplate;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveNotificationTemplateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('settings.manage') ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $routeTemplate = $this->route('notificationTemplate');
        $templateId = $routeTemplate instanceof NotificationTemplate ? $routeTemplate->id : $routeTemplate;

        return [
            'key' => [
                'required',
                'string',
                'max:120',
                'regex:/^[a-z0-9._-]+$/',
                Rule::unique('notification_templates', 'key')->ignore($templateId),
            ],
            'name' => ['required', 'string', 'max:150'],
            'channel' => ['required', 'string', Rule::in(['email', 'push', 'sms', 'in_app'])],
            'subject' => ['nullable', 'array'],
            'subject.en' => ['nullable', 'string', 'max:255'],
            'subject.hi' => ['nullable', 'string', 'max:255'],
            'body' => ['required', 'array'],
            'body.en' => ['required', 'string'],
            'body.hi' => ['nullable', 'string'],
            'variables' => ['nullable', 'array'],
            'variables.*' => ['string', 'max:80'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }
}
