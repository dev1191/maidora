<?php

namespace App\Domain\Catalog\Actions;

use App\Domain\Catalog\Models\Campaign;
use App\Domain\Notification\Contracts\PushProvider;
use App\Domain\Notification\Contracts\SmsProvider;
use App\Domain\Notification\Models\NotificationDelivery;
use App\Enums\CampaignChannel;
use App\Enums\CampaignStatus;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Mail;
use Throwable;

class SendCampaignAction
{
    public function __construct(
        private readonly PushProvider $pushProvider,
        private readonly SmsProvider $smsProvider,
    ) {}

    public function execute(Campaign $campaign): int
    {
        $campaign->loadMissing(['coupon:id,code', 'zones:id']);

        $sent = 0;

        $this->audienceQuery($campaign)
            ->with(['devices' => fn ($query) => $query->whereNull('revoked_at')])
            ->chunkById(100, function ($users) use ($campaign, &$sent): void {
                foreach ($users as $user) {
                    $sent += $this->deliverToUser($campaign, $user);
                }
            });

        $updates = [
            'sent_count' => $campaign->sent_count + $sent,
        ];

        if (in_array($campaign->status, [CampaignStatus::Draft, CampaignStatus::Scheduled], true)) {
            $updates['status'] = CampaignStatus::Active;
        }

        $campaign->update($updates);

        return $sent;
    }

    /**
     * @return Builder<User>
     */
    private function audienceQuery(Campaign $campaign): Builder
    {
        $query = User::query();

        match ($campaign->audience_type) {
            'all_customers' => $query->whereHas('customerProfile'),
            'new_customers' => $query->whereHas('customerProfile')
                ->where('created_at', '>=', now()->subDays(30)),
            'repeat_customers' => $query->whereHas('customerProfile')
                ->where('created_at', '<', now()->subDays(30)),
            'inactive_customers' => $query->whereHas('customerProfile')
                ->where('status', '!=', UserStatus::Active->value),
            'all_workers' => $query->whereHas('workerProfile'),
            'active_workers' => $query->whereHas(
                'workerProfile',
                fn (Builder $workerQuery) => $workerQuery->where('approval_status', WorkerApprovalStatus::Approved->value),
            ),
            'inactive_workers' => $query->whereHas(
                'workerProfile',
                fn (Builder $workerQuery) => $workerQuery->where('approval_status', '!=', WorkerApprovalStatus::Approved->value),
            ),
            default => $query->where(function (Builder $sub): void {
                $sub->whereHas('customerProfile')->orWhereHas('workerProfile');
            }),
        };

        $zoneIds = $campaign->zones->pluck('id')->all();

        if ($zoneIds !== [] && in_array($campaign->audience_type, ['all_workers', 'active_workers', 'inactive_workers'], true)) {
            $query->whereHas(
                'workerProfile',
                fn (Builder $workerQuery) => $workerQuery->whereIn('home_zone_id', $zoneIds),
            );
        }

        return $query;
    }

    private function deliverToUser(Campaign $campaign, User $user): int
    {
        $title = $campaign->subject ?: $campaign->name;
        $payload = [
            'campaign_id' => $campaign->id,
            'campaign_code' => $campaign->code,
            'coupon_code' => $campaign->coupon?->code,
            'title' => $title,
            'message' => $campaign->message,
        ];

        return match ($campaign->channel) {
            CampaignChannel::Push => $this->sendPush($campaign, $user, $title, $payload),
            CampaignChannel::Sms => $this->sendSms($campaign, $user, $payload),
            CampaignChannel::Email => $this->sendEmail($campaign, $user, $title, $payload),
            CampaignChannel::InApp => $this->sendInApp($user, $payload),
        };
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    private function sendPush(Campaign $campaign, User $user, string $title, array $payload): int
    {
        $delivered = 0;

        foreach ($user->devices as $device) {
            try {
                $reference = $this->pushProvider->send(
                    $device->push_token,
                    $title,
                    $campaign->message,
                    $payload,
                );

                NotificationDelivery::query()->create([
                    'user_id' => $user->id,
                    'channel' => CampaignChannel::Push->value,
                    'provider' => $this->pushProvider->providerKey(),
                    'event_type' => 'campaign.sent',
                    'recipient' => $device->push_token,
                    'status' => 'sent',
                    'provider_reference' => $reference,
                    'payload' => $payload,
                    'delivered_at' => now(),
                ]);

                $delivered++;
            } catch (Throwable $exception) {
                NotificationDelivery::query()->create([
                    'user_id' => $user->id,
                    'channel' => CampaignChannel::Push->value,
                    'provider' => $this->pushProvider->providerKey(),
                    'event_type' => 'campaign.sent',
                    'recipient' => $device->push_token,
                    'status' => 'failed',
                    'payload' => $payload,
                    'error_message' => $exception->getMessage(),
                ]);
            }
        }

        return $delivered;
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    private function sendSms(Campaign $campaign, User $user, array $payload): int
    {
        if (! $user->phone) {
            return 0;
        }

        try {
            $reference = $this->smsProvider->send($user->phone, $campaign->message);

            NotificationDelivery::query()->create([
                'user_id' => $user->id,
                'channel' => CampaignChannel::Sms->value,
                'provider' => $this->smsProvider->providerKey(),
                'event_type' => 'campaign.sent',
                'recipient' => $user->phone,
                'status' => 'sent',
                'provider_reference' => $reference,
                'payload' => $payload,
                'delivered_at' => now(),
            ]);

            return 1;
        } catch (Throwable $exception) {
            NotificationDelivery::query()->create([
                'user_id' => $user->id,
                'channel' => CampaignChannel::Sms->value,
                'provider' => $this->smsProvider->providerKey(),
                'event_type' => 'campaign.sent',
                'recipient' => $user->phone,
                'status' => 'failed',
                'payload' => $payload,
                'error_message' => $exception->getMessage(),
            ]);

            return 0;
        }
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    private function sendEmail(Campaign $campaign, User $user, string $subject, array $payload): int
    {
        if (! $user->email) {
            return 0;
        }

        try {
            Mail::raw($campaign->message, function ($message) use ($user, $subject): void {
                $message->to($user->email)->subject($subject);
            });

            NotificationDelivery::query()->create([
                'user_id' => $user->id,
                'channel' => CampaignChannel::Email->value,
                'provider' => config('mail.default', 'smtp'),
                'event_type' => 'campaign.sent',
                'recipient' => $user->email,
                'status' => 'sent',
                'payload' => $payload,
                'delivered_at' => now(),
            ]);

            return 1;
        } catch (Throwable $exception) {
            NotificationDelivery::query()->create([
                'user_id' => $user->id,
                'channel' => CampaignChannel::Email->value,
                'provider' => config('mail.default', 'smtp'),
                'event_type' => 'campaign.sent',
                'recipient' => $user->email,
                'status' => 'failed',
                'payload' => $payload,
                'error_message' => $exception->getMessage(),
            ]);

            return 0;
        }
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    private function sendInApp(User $user, array $payload): int
    {
        NotificationDelivery::query()->create([
            'user_id' => $user->id,
            'channel' => CampaignChannel::InApp->value,
            'provider' => 'in_app',
            'event_type' => 'campaign.sent',
            'recipient' => (string) $user->id,
            'status' => 'sent',
            'payload' => $payload,
            'delivered_at' => now(),
        ]);

        return 1;
    }
}
