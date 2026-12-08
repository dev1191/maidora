<?php

namespace App\Domain\Notification\Actions;

use App\Domain\Notification\Contracts\SmsProvider;
use App\Domain\Notification\Models\NotificationTemplate;
use App\Models\User;
use Illuminate\Support\Facades\Mail;

class SendTemplatedNotificationAction
{
    public function __construct(
        private readonly SendUserPushAction $sendUserPushAction,
        private readonly SmsProvider $smsProvider,
    ) {}

    /**
     * @param  array<string, scalar|null>  $data
     * @param  array<string, scalar>  $pushData
     */
    public function execute(
        User $user,
        string $templateKey,
        array $data = [],
        array $pushData = [],
    ): bool {
        $template = NotificationTemplate::query()
            ->where('key', $templateKey)
            ->where('is_active', true)
            ->first();

        if (! $template) {
            return false;
        }

        $rendered = $template->render($data);

        return match ($template->channel) {
            'email' => $this->sendEmail($user, $rendered['subject'] ?? $template->name, $rendered['body']),
            'push' => $this->sendPush($user, $templateKey, $rendered['subject'] ?? $template->name, $rendered['body'], $pushData),
            'sms' => $this->sendSms($user, $rendered['body']),
            default => false,
        };
    }

    private function sendEmail(User $user, string $subject, string $body): bool
    {
        if (! filled($user->email)) {
            return false;
        }

        Mail::send('emails.templated-notification', [
            'subject' => $subject,
            'body' => $body,
        ], function ($message) use ($user, $subject): void {
            $message->to($user->email, $user->name)->subject($subject);
        });

        return true;
    }

    /**
     * @param  array<string, scalar>  $pushData
     */
    private function sendPush(User $user, string $eventType, string $title, string $body, array $pushData): bool
    {
        $this->sendUserPushAction->execute(
            user: $user,
            eventType: $eventType,
            title: $title,
            body: $body,
            data: $pushData,
        );

        return true;
    }

    private function sendSms(User $user, string $body): bool
    {
        if (! filled($user->phone)) {
            return false;
        }

        return $this->smsProvider->send($user->phone, $body) !== null;
    }
}
