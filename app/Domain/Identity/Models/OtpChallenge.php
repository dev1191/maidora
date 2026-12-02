<?php

namespace App\Domain\Identity\Models;

use App\Enums\OtpChallengeStatus;
use App\Enums\OtpPurpose;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int|null $user_id
 * @property string $phone
 * @property OtpPurpose $purpose
 * @property string $code_hash
 * @property Carbon $expires_at
 * @property Carbon|null $consumed_at
 * @property int $attempt_count
 * @property int $max_attempts
 * @property string $provider
 * @property string|null $provider_reference
 * @property OtpChallengeStatus $status
 * @property string|null $ip_address
 * @property Carbon $requested_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class OtpChallenge extends Model
{
    protected $fillable = [
        'user_id',
        'phone',
        'purpose',
        'code_hash',
        'expires_at',
        'consumed_at',
        'attempt_count',
        'max_attempts',
        'provider',
        'provider_reference',
        'status',
        'ip_address',
        'requested_at',
    ];

    protected $hidden = [
        'code_hash',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'purpose' => OtpPurpose::class,
            'status' => OtpChallengeStatus::class,
            'expires_at' => 'datetime',
            'consumed_at' => 'datetime',
            'requested_at' => 'datetime',
            'attempt_count' => 'integer',
            'max_attempts' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function isExpired(): bool
    {
        return $this->expires_at->isPast();
    }
}
