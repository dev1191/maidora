<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Customer\Models\Referral;
use App\Domain\Customer\Models\ReferralCode;
use App\Enums\ReferralStatus;
use App\Models\User;
use App\Settings\ReferralSettings;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

#[Group('Customer - Referrals')]
class ReferralController extends ApiController
{
    /**
     * Get the authenticated user's referral code, stats, and referral history.
     */
    public function index(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $referralCode = ReferralCode::query()->firstOrCreate(
            ['user_id' => $user->id],
            [
                'code' => strtoupper(Str::random(8)),
                'total_referrals' => 0,
                'total_reward_earned' => '0.00',
                'is_active' => true,
            ],
        );

        $referralSettings = app(ReferralSettings::class);
        $referrals = Referral::query()
            ->where('referrer_user_id', $user->id)
            ->with('referred:id,name')
            ->latest('id')
            ->get()
            ->map(fn (Referral $referral): array => [
                'id' => $referral->id,
                'referred_name' => $referral->referred->name ?? 'User',
                'status' => $referral->status->value,
                'reward_amount' => (float) $referral->referrer_reward_amount,
                'reward_currency' => $referralSettings->reward_currency,
                'rewarded_at' => $referral->rewarded_at?->toIso8601String(),
                'created_at' => $referral->created_at?->toIso8601String(),
            ])
            ->values();

        return $this->success([
            'code' => $referralCode->code,
            'is_active' => (bool) $referralCode->is_active,
            'stats' => [
                'total_referrals' => $referrals->count(),
                'rewarded_count' => $referrals->where('status', ReferralStatus::Rewarded->value)->count(),
                'pending_count' => $referrals->where('status', ReferralStatus::Pending->value)->count(),
                'total_reward_earned' => (float) $referralCode->total_reward_earned,
            ],
            'referrals' => $referrals,
        ]);
    }
}
