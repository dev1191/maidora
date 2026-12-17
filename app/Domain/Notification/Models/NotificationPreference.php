<?php

namespace App\Domain\Notification\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $user_id
 * @property string $type
 * @property string $category
 * @property bool $enabled
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class NotificationPreference extends Model
{
    protected $fillable = [
        'user_id',
        'type',
        'category',
        'enabled',
    ];

    protected $casts = [
        'enabled' => 'boolean',
    ];

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return array<int, array{type: string, category: string, enabled: bool}>
     */
    public static function defaultPreferences(): array
    {
        return [
            ['type' => 'topic', 'category' => 'reminders', 'enabled' => true],
            ['type' => 'topic', 'category' => 'offers', 'enabled' => true],
            ['type' => 'topic', 'category' => 'promotions', 'enabled' => true],
            ['type' => 'topic', 'category' => 'support', 'enabled' => true],
            ['type' => 'topic', 'category' => 'payout_alerts', 'enabled' => true],
            ['type' => 'channel', 'category' => 'push', 'enabled' => true],
            ['type' => 'channel', 'category' => 'sms', 'enabled' => false],
            ['type' => 'channel', 'category' => 'whatsapp', 'enabled' => false],
            ['type' => 'channel', 'category' => 'email', 'enabled' => true],
            ['type' => 'setting', 'category' => 'ringtone', 'enabled' => true],
            ['type' => 'setting', 'category' => 'vibration', 'enabled' => true],
            ['type' => 'setting', 'category' => 'quiet_hours', 'enabled' => false],
        ];
    }
}
