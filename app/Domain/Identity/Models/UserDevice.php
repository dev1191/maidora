<?php

namespace App\Domain\Identity\Models;

use App\Enums\DevicePlatform;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $user_id
 * @property DevicePlatform $platform
 * @property string $push_token
 * @property string $push_token_hash
 * @property string|null $device_id
 * @property string|null $app_version
 * @property Carbon|null $last_seen_at
 * @property Carbon|null $revoked_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class UserDevice extends Model
{
    protected $fillable = [
        'user_id',
        'platform',
        'push_token',
        'push_token_hash',
        'device_id',
        'app_version',
        'last_seen_at',
        'revoked_at',
    ];

    protected $hidden = [
        'push_token',
        'push_token_hash',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'platform' => DevicePlatform::class,
            'last_seen_at' => 'datetime',
            'revoked_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
