<?php

namespace App\Domain\Compensation\Models;

use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\PayoutAccountVerificationStatus;
use App\Enums\PayoutMethod;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

/**
 * @property int $id
 * @property int $worker_profile_id
 * @property PayoutMethod $method
 * @property string|null $provider_code
 * @property string $account_label
 * @property string $account_identifier_encrypted
 * @property string $account_last4
 * @property string $holder_name
 * @property PayoutAccountVerificationStatus $verification_status
 * @property int|null $verified_by
 * @property Carbon|null $verified_at
 * @property bool $is_default
 * @property bool $active
 * @property array<string, mixed>|null $meta
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerPayoutAccount extends Model
{
    use LogsActivity;

    protected $fillable = [
        'worker_profile_id',
        'method',
        'provider_code',
        'account_label',
        'account_identifier_encrypted',
        'account_last4',
        'holder_name',
        'verification_status',
        'verified_by',
        'verified_at',
        'is_default',
        'active',
        'meta',
    ];

    protected $hidden = [
        'account_identifier_encrypted',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'method' => PayoutMethod::class,
            'account_identifier_encrypted' => 'encrypted',
            'verification_status' => PayoutAccountVerificationStatus::class,
            'verified_at' => 'datetime',
            'is_default' => 'boolean',
            'active' => 'boolean',
            'meta' => 'array',
        ];
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['method', 'provider_code', 'account_last4', 'verification_status', 'is_default', 'active'])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
    }

    public function maskedIdentifier(): string
    {
        return '****'.$this->account_last4;
    }

    /**
     * @return BelongsTo<WorkerProfile, $this>
     */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_profile_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function verifier(): BelongsTo
    {
        return $this->belongsTo(User::class, 'verified_by');
    }
}
