<?php

namespace App\Domain\Growth\Actions;

use App\Domain\Customer\Models\Referral;
use App\Enums\ReferralStatus;
use Illuminate\Support\Facades\DB;

class MarkReferralRewardedAction
{
    public function execute(Referral $referral): Referral
    {
        if ($referral->status === ReferralStatus::Rewarded) {
            return $referral;
        }

        return DB::transaction(function () use ($referral): Referral {
            $referral->update([
                'status' => ReferralStatus::Rewarded,
                'qualified_at' => $referral->qualified_at ?? now(),
                'rewarded_at' => now(),
            ]);

            $referral->referralCode()->increment('total_reward_earned', (float) $referral->referrer_reward_amount);

            return $referral;
        });
    }
}
