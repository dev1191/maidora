<?php

namespace App\Domain\Customer\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Customer\Models\Referral;
use App\Domain\Customer\Models\ReferralCode;
use App\Enums\ReferralStatus;
use App\Settings\ReferralSettings;
use Illuminate\Support\Facades\DB;

class RewardReferralOnBookingCompletedAction
{
    public function execute(Booking $booking): void
    {
        if (! $booking->customer_id) {
            return;
        }

        $settings = app(ReferralSettings::class);
        if (! $settings->referrals_enabled) {
            return;
        }

        if ((float) $booking->total_amount < (float) $settings->min_booking_amount) {
            return;
        }

        DB::transaction(function () use ($booking): void {
            /** @var Referral|null $referral */
            $referral = Referral::query()
                ->where('referred_user_id', $booking->customer_id)
                ->where('status', ReferralStatus::Pending)
                ->lockForUpdate()
                ->first();

            if ($referral === null) {
                return;
            }

            $referral->update([
                'status' => ReferralStatus::Rewarded,
                'rewarded_at' => now(),
            ]);

            if ($referral->referral_code_id) {
                ReferralCode::query()
                    ->whereKey($referral->referral_code_id)
                    ->increment('total_referrals');

                if ((float) $referral->referrer_reward_amount > 0) {
                    ReferralCode::query()
                        ->whereKey($referral->referral_code_id)
                        ->increment('total_reward_earned', (float) $referral->referrer_reward_amount);
                }
            }
        });
    }
}
