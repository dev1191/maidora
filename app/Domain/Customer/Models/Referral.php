<?php

namespace App\Domain\Customer\Models;

use App\Domain\Booking\Models\Booking;
use App\Enums\ReferralStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $referrer_user_id
 * @property int $referred_user_id
 * @property int $referral_code_id
 * @property int|null $qualifying_booking_id
 * @property ReferralStatus $status
 * @property string $referrer_reward_amount
 * @property string $referred_reward_amount
 * @property Carbon|null $qualified_at
 * @property Carbon|null $rewarded_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class Referral extends Model
{
    protected $fillable = [
        'referrer_user_id',
        'referred_user_id',
        'referral_code_id',
        'qualifying_booking_id',
        'status',
        'referrer_reward_amount',
        'referred_reward_amount',
        'qualified_at',
        'rewarded_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'status' => ReferralStatus::class,
            'referrer_reward_amount' => 'decimal:2',
            'referred_reward_amount' => 'decimal:2',
            'qualified_at' => 'datetime',
            'rewarded_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function referrer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'referrer_user_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function referred(): BelongsTo
    {
        return $this->belongsTo(User::class, 'referred_user_id');
    }

    /**
     * @return BelongsTo<ReferralCode, $this>
     */
    public function referralCode(): BelongsTo
    {
        return $this->belongsTo(ReferralCode::class);
    }

    /**
     * @return BelongsTo<Booking, $this>
     */
    public function qualifyingBooking(): BelongsTo
    {
        return $this->belongsTo(Booking::class, 'qualifying_booking_id');
    }
}
