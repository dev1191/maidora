<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Customer\Models\Referral;
use App\Domain\Customer\Models\ReferralCode;
use App\Enums\ReferralStatus;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminReferralController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('referrals.view');

        $referralCodes = ReferralCode::query()
            ->with('user:id,name,email,phone')
            ->latest('id')
            ->get()
            ->map(fn (ReferralCode $code): array => [
                'id' => $code->id,
                'code' => $code->code,
                'user_name' => $code->user?->name ?? 'Unknown',
                'user_email' => demo_mask_email($code->user?->email),
                'total_referrals' => $code->total_referrals,
                'total_reward_earned' => (float) $code->total_reward_earned,
                'is_active' => $code->is_active,
            ]);

        $referrals = Referral::query()
            ->with([
                'referrer:id,name,email',
                'referred:id,name,email',
                'referralCode:id,code',
                'qualifyingBooking:id,booking_number',
            ])
            ->latest('id')
            ->get()
            ->map(fn (Referral $referral): array => [
                'id' => $referral->id,
                'code' => $referral->referralCode?->code ?? '',
                'referrer_name' => $referral->referrer?->name ?? 'Unknown',
                'referrer_email' => demo_mask_email($referral->referrer?->email),
                'referred_name' => $referral->referred?->name ?? 'Unknown',
                'referred_email' => demo_mask_email($referral->referred?->email),
                'booking_number' => $referral->qualifyingBooking?->booking_number,
                'status' => $referral->status->value,
                'referrer_reward_amount' => (float) $referral->referrer_reward_amount,
                'referred_reward_amount' => (float) $referral->referred_reward_amount,
                'qualified_at' => $referral->qualified_at?->toDateTimeString(),
                'rewarded_at' => $referral->rewarded_at?->toDateTimeString(),
            ]);

        return Inertia::render('admin/referrals/index', [
            'referralCodes' => $referralCodes,
            'referrals' => $referrals,
        ]);
    }

    public function toggleCode(ReferralCode $referralCode): RedirectResponse
    {
        Gate::authorize('referrals.manage');

        $referralCode->update([
            'is_active' => ! $referralCode->is_active,
        ]);

        return back()->with('success', 'Referral code status updated.');
    }

    public function markRewarded(Referral $referral): RedirectResponse
    {
        Gate::authorize('referrals.manage');

        if ($referral->status === ReferralStatus::Rewarded) {
            return back()->with('success', 'Referral is already rewarded.');
        }

        DB::transaction(function () use ($referral): void {
            $referral->update([
                'status' => ReferralStatus::Rewarded,
                'qualified_at' => $referral->qualified_at ?? now(),
                'rewarded_at' => now(),
            ]);

            $referral->referralCode()->increment('total_reward_earned', (float) $referral->referrer_reward_amount);
        });

        return back()->with('success', 'Referral marked as rewarded.');
    }
}
