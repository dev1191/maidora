<?php

namespace App\Domain\Notification\Actions;

use App\Domain\Notification\Models\NotificationPreference;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class UpdateNotificationPreferencesAction
{
    /**
     * @param  array<string, mixed>  $preferences
     */
    public function execute(User $user, array $preferences): void
    {
        DB::transaction(function () use ($user, $preferences): void {
            foreach ($preferences as $pref) {
                $type = $pref['type'] ?? 'topic';
                $category = $pref['category'];
                $enabled = (bool) ($pref['enabled'] ?? true);

                NotificationPreference::updateOrCreate(
                    [
                        'user_id' => $user->id,
                        'type' => $type,
                        'category' => $category,
                    ],
                    [
                        'enabled' => $enabled,
                    ]
                );
            }
        });
    }

    /**
     * @return array<string, mixed>
     */
    public function getPreferences(User $user): array
    {
        $preferences = NotificationPreference::query()
            ->where('user_id', $user->id)
            ->get()
            ->keyBy(fn ($p) => $p->type.'.'.$p->category);

        $result = [];

        // Topics
        foreach (['reminders', 'offers', 'promotions', 'support', 'payout_alerts'] as $category) {
            $pref = $preferences['topic.'.$category] ?? null;
            $result['topics'][$category] = $pref ? (bool) $pref->enabled : true;
        }

        // Channels
        foreach (['push', 'sms', 'whatsapp', 'email'] as $category) {
            $pref = $preferences['channel.'.$category] ?? null;
            $result['channels'][$category] = $pref ? (bool) $pref->enabled : true;
        }

        // Settings
        foreach (['ringtone', 'vibration', 'quiet_hours'] as $category) {
            $pref = $preferences['setting.'.$category] ?? null;
            $result['settings'][$category] = $pref ? (bool) $pref->enabled : true;
        }

        return $result;
    }
}
