<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Customer\Models\Referral;
use App\Domain\Customer\Models\ReferralCode;
use App\Enums\ReferralStatus;
use App\Http\Controllers\Controller;
use App\Queries\ReferralListQuery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminReferralController extends Controller
{
    public function index(Request $request, ReferralListQuery $query): Response
    {
        Gate::authorize('referrals.view');

        $referralCodes = ReferralCode::query()
            ->with('user:id,name,email,phone')
            ->latest('id')
            ->get()
            ->map(fn (ReferralCode $code): array => [
                'id' => $code->id,
                'code' => $code->code,
                'user_name' => $code->user->name ?? 'Unknown',
                'user_email' => demo_mask_email($code->user?->email),
                'total_referrals' => $code->total_referrals,
                'total_reward_earned' => (float) $code->total_reward_earned,
                'is_active' => $code->is_active,
            ]);

        return Inertia::render('admin/referrals/index', [
            'referralCodes' => $referralCodes,
            'referrals' => $query->paginate($request, 20),
            'filters' => $query->filters($request, ['search', 'status']),
            'statuses' => array_map(fn (ReferralStatus $s): string => $s->value, ReferralStatus::cases()),
        ]);
    }

    public function toggleCode(ReferralCode $referralCode): RedirectResponse
    {
        Gate::authorize('referrals.manage');

        $referralCode->update([
            'is_active' => ! $referralCode->is_active,
        ]);

        return back()->with('success', __('messages.referral.status_updated'));
    }

    public function markRewarded(Referral $referral): RedirectResponse
    {
        Gate::authorize('referrals.manage');

        if ($referral->status === ReferralStatus::Rewarded) {
            return back()->with('success', __('messages.referral.already_rewarded'));
        }

        DB::transaction(function () use ($referral): void {
            $referral->update([
                'status' => ReferralStatus::Rewarded,
                'qualified_at' => $referral->qualified_at ?? now(),
                'rewarded_at' => now(),
            ]);

            $referral->referralCode()->increment('total_reward_earned', (float) $referral->referrer_reward_amount);
        });

        return back()->with('success', __('messages.referral.marked_rewarded'));
    }
}
