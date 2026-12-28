<?php

namespace App\Domain\Customer\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Customer\Models\Referral;
use App\Domain\Customer\Models\ReferralCode;
use App\Domain\Payment\Models\CustomerWallet;
use App\Domain\Payment\Models\CustomerWalletTransaction;
use App\Enums\ReferralStatus;
use App\Jobs\SendTemplatedNotificationJob;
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

        $rewardedReferral = DB::transaction(function () use ($booking, $settings): ?array {
            /** @var Referral|null $referral */
            $referral = Referral::query()
                ->where('referred_user_id', $booking->customer_id)
                ->where('status', ReferralStatus::Pending)
                ->lockForUpdate()
                ->first();

            if ($referral === null) {
                return null;
            }

            /** @var ReferralCode|null $referralCode */
            $referralCode = $referral->referral_code_id
                ? ReferralCode::query()->whereKey($referral->referral_code_id)->lockForUpdate()->first()
                : null;

            if ($referralCode !== null && ! $referralCode->is_active) {
                return null;
            }

            $rewardAmount = round((float) $referral->referrer_reward_amount, 2);

            $referral->update([
                'status' => ReferralStatus::Rewarded,
                'rewarded_at' => now(),
            ]);

            if ($referralCode !== null) {
                $referralCode->increment('total_referrals');

                if ($rewardAmount > 0) {
                    $referralCode->increment('total_reward_earned', $rewardAmount);
                }
            }

            if ($rewardAmount > 0 && $referral->referrer_user_id) {
                /** @var CustomerWallet $wallet */
                $wallet = CustomerWallet::query()->firstOrCreate(
                    ['customer_id' => $referral->referrer_user_id],
                    [
                        'currency' => $settings->reward_currency ?: default_currency(),
                        'balance' => '0.00',
                        'is_frozen' => false,
                    ],
                );

                $lockedWallet = CustomerWallet::query()
                    ->whereKey($wallet->id)
                    ->lockForUpdate()
                    ->first();

                if ($lockedWallet !== null && ! $lockedWallet->is_frozen) {
                    $beforeBalance = (float) $lockedWallet->balance;
                    $afterBalance = round($beforeBalance + $rewardAmount, 2);

                    $lockedWallet->update(['balance' => $afterBalance]);

                    CustomerWalletTransaction::query()->create([
                        'wallet_id' => $lockedWallet->id,
                        'type' => 'credit',
                        'amount' => $rewardAmount,
                        'balance_before' => $beforeBalance,
                        'balance_after' => $afterBalance,
                        'reference_type' => Referral::class,
                        'reference_id' => $referral->id,
                        'description' => "Referral reward for booking {$booking->booking_number}",
                    ]);
                }
            }

            return [
                'referrer_user_id' => $referral->referrer_user_id,
                'reward_amount' => $rewardAmount,
                'referral_id' => $referral->id,
            ];
        });

        if ($rewardedReferral !== null && $rewardedReferral['referrer_user_id']) {
            $currency = $settings->reward_currency ?: default_currency();
            $data = [
                'amount' => format_money($rewardedReferral['reward_amount'], $currency),
                'booking_number' => $booking->booking_number,
            ];
            $pushData = [
                'type' => 'referral_rewarded',
                'referral_id' => (string) $rewardedReferral['referral_id'],
                'booking_id' => (string) $booking->id,
            ];

            SendTemplatedNotificationJob::dispatch(
                $rewardedReferral['referrer_user_id'],
                'referral.rewarded_push',
                $data,
                $pushData,
            );
        }
    }
}
