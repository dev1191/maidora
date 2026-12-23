<?php

use App\Domain\Catalog\Actions\SendCampaignAction;
use App\Domain\Catalog\Models\Campaign;
use App\Domain\Catalog\Models\Coupon;
use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Customer\Models\Referral;
use App\Domain\Customer\Models\ReferralCode;
use App\Domain\Identity\Models\UserDevice;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Notification\Models\NotificationDelivery;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\CampaignChannel;
use App\Enums\CampaignStatus;
use App\Enums\CouponDiscountType;
use App\Enums\DevicePlatform;
use App\Enums\ReferralStatus;
use App\Jobs\SendCampaignJob;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

test('campaign permissions enforce view and manage boundaries', function () {
    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);
    $opsManager = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);

    $campaign = Campaign::query()->create([
        'name' => 'Spring Promo',
        'code' => 'SPRING26',
        'channel' => CampaignChannel::Push,
        'status' => CampaignStatus::Draft,
        'audience_type' => 'all_customers',
        'message' => 'Spring clean promo',
    ]);

    $this->actingAs($dispatcher)
        ->get(route('admin.campaigns.index'))
        ->assertForbidden();

    $this->actingAs($opsManager)
        ->get(route('admin.campaigns.index'))
        ->assertOk();

    $this->actingAs($opsManager)
        ->post(route('admin.campaigns.store'), [
            'name' => 'Unauthorized',
            'code' => 'NOPE',
            'channel' => CampaignChannel::Push->value,
            'status' => CampaignStatus::Draft->value,
            'audience_type' => 'all_customers',
            'message' => 'Test',
        ])
        ->assertForbidden();

    $this->actingAs($opsManager)
        ->delete(route('admin.campaigns.destroy', $campaign))
        ->assertForbidden();
});

test('catalog manager can create, update, change status, and delete campaigns with zone pivots', function () {
    Storage::fake('public');

    $catalogManager = createStaffUser(PermissionCatalog::ROLE_CATALOG_MANAGER);
    $zone = ServiceZone::factory()->create(['active' => true]);
    $coupon = Coupon::query()->create([
        'code' => 'CAMP20',
        'name' => 'Campaign 20',
        'discount_type' => CouponDiscountType::Percentage,
        'discount_value' => 20,
        'first_booking_only' => false,
        'is_active' => true,
    ]);

    $this->actingAs($catalogManager)
        ->post(route('admin.campaigns.store'), [
            'name' => 'Monsoon Push',
            'code' => 'monsoon26',
            'channel' => CampaignChannel::Push->value,
            'status' => CampaignStatus::Draft->value,
            'audience_type' => 'new_customers',
            'coupon_id' => $coupon->id,
            'subject' => 'Monsoon Offer',
            'message' => 'Book with CAMP20 for 20% off.',
            'zone_ids' => [$zone->id],
            'image' => UploadedFile::fake()->image('campaign-banner.jpg', 1200, 600),
        ])
        ->assertRedirect();

    $campaign = Campaign::query()->where('code', 'MONSOON26')->firstOrFail();

    expect($campaign->coupon_id)->toBe($coupon->id)
        ->and($campaign->zones()->pluck('service_zones.id')->all())->toBe([$zone->id])
        ->and($campaign->getFirstMedia('image'))->not->toBeNull();

    $this->actingAs($catalogManager)
        ->patch(route('admin.campaigns.status', $campaign), [
            'status' => CampaignStatus::Active->value,
        ])
        ->assertRedirect();

    expect($campaign->fresh()->status)->toBe(CampaignStatus::Active);

    $this->actingAs($catalogManager)
        ->put(route('admin.campaigns.update', $campaign), [
            'name' => 'Monsoon Email',
            'code' => 'MONSOON26',
            'channel' => CampaignChannel::Email->value,
            'status' => CampaignStatus::Paused->value,
            'audience_type' => 'all_workers',
            'coupon_id' => null,
            'subject' => 'Updated Subject',
            'message' => 'Updated message.',
            'zone_ids' => [],
        ])
        ->assertRedirect();

    $campaign->refresh();

    expect($campaign->channel)->toBe(CampaignChannel::Email)
        ->and($campaign->status)->toBe(CampaignStatus::Paused)
        ->and($campaign->zones()->count())->toBe(0);

    $this->actingAs($catalogManager)
        ->delete(route('admin.campaigns.destroy', $campaign))
        ->assertRedirect();

    expect(Campaign::query()->find($campaign->id))->toBeNull();
});

test('referral permissions and admin referral actions work as expected', function () {
    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);
    $finance = createStaffUser(PermissionCatalog::ROLE_FINANCE);
    $opsManager = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);

    $referrer = User::factory()->create();
    $referred = User::factory()->create();

    $referralCode = ReferralCode::query()->create([
        'user_id' => $referrer->id,
        'code' => 'REF100',
        'total_referrals' => 1,
        'total_reward_earned' => 0,
        'is_active' => true,
    ]);

    $referral = Referral::query()->create([
        'referrer_user_id' => $referrer->id,
        'referred_user_id' => $referred->id,
        'referral_code_id' => $referralCode->id,
        'status' => ReferralStatus::Qualified,
        'referrer_reward_amount' => 150,
        'referred_reward_amount' => 100,
        'qualified_at' => now(),
    ]);

    $this->actingAs($dispatcher)
        ->get(route('admin.referrals.index'))
        ->assertForbidden();

    $this->actingAs($finance)
        ->get(route('admin.referrals.index'))
        ->assertOk();

    // Search and status filters run through ReferralListQuery (filter[...] params).
    $this->actingAs($finance)
        ->get(route('admin.referrals.index').'?filter[search]=REF100&filter[status]=qualified')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/referrals/index')
            ->where('referrals.total', 1)
            ->where('referrals.data.0.code', 'REF100')
            ->where('filters.search', 'REF100')
            ->where('filters.status', 'qualified'),
        );

    $this->actingAs($finance)
        ->get(route('admin.referrals.index').'?filter[status]=rewarded')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('referrals.total', 0),
        );

    $this->actingAs($finance)
        ->get(route('admin.referrals.index').'?filter[search]=no-such-referral')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('referrals.total', 0),
        );

    $this->actingAs($finance)
        ->post(route('admin.referrals.reward', $referral))
        ->assertForbidden();

    $this->actingAs($opsManager)
        ->patch(route('admin.referrals.codes.toggle', $referralCode))
        ->assertRedirect();

    expect($referralCode->fresh()->is_active)->toBeFalse();

    $this->actingAs($opsManager)
        ->post(route('admin.referrals.reward', $referral))
        ->assertRedirect();

    expect($referral->fresh()->status)->toBe(ReferralStatus::Rewarded)
        ->and((float) $referralCode->fresh()->total_reward_earned)->toBe(150.0);
});

test('campaigns can be queued and delivered across push, sms, email, and in_app channels', function () {
    Queue::fake();
    Mail::fake();

    $catalogManager = createStaffUser(PermissionCatalog::ROLE_CATALOG_MANAGER);
    $customer = User::factory()->create(['phone' => '+9779800001111', 'email' => 'customer-camp@example.com']);
    CustomerProfile::factory()->create(['user_id' => $customer->id]);
    UserDevice::query()->create([
        'user_id' => $customer->id,
        'platform' => DevicePlatform::Android,
        'push_token' => 'token-customer-1',
        'push_token_hash' => hash('sha256', 'token-customer-1'),
    ]);

    $workerUser = User::factory()->create(['phone' => '+9779800002222', 'email' => 'worker-camp@example.com']);
    WorkerProfile::factory()->create(['user_id' => $workerUser->id]);

    $pushCampaign = Campaign::query()->create([
        'name' => 'Push Offer',
        'code' => 'PUSH1',
        'channel' => CampaignChannel::Push,
        'status' => CampaignStatus::Draft,
        'audience_type' => 'all_customers',
        'message' => 'Push body',
    ]);

    $this->actingAs($catalogManager)
        ->post(route('admin.campaigns.send', $pushCampaign))
        ->assertRedirect();

    Queue::assertPushed(SendCampaignJob::class, fn (SendCampaignJob $job): bool => $job->campaignId === $pushCampaign->id);

    $action = app(SendCampaignAction::class);
    expect($action->execute($pushCampaign))->toBe(1)
        ->and($pushCampaign->fresh()->sent_count)->toBe(1)
        ->and($pushCampaign->fresh()->status)->toBe(CampaignStatus::Active);

    $smsCampaign = Campaign::query()->create([
        'name' => 'Worker SMS',
        'code' => 'SMS1',
        'channel' => CampaignChannel::Sms,
        'status' => CampaignStatus::Draft,
        'audience_type' => 'all_workers',
        'message' => 'Worker shift bonus',
    ]);
    expect($action->execute($smsCampaign))->toBe(1);

    $emailCampaign = Campaign::query()->create([
        'name' => 'All Users Email',
        'code' => 'EMAIL1',
        'channel' => CampaignChannel::Email,
        'status' => CampaignStatus::Draft,
        'audience_type' => 'all_users',
        'subject' => 'Hello Maidora',
        'message' => 'Email body',
    ]);
    expect($action->execute($emailCampaign))->toBe(2);

    $inAppCampaign = Campaign::query()->create([
        'name' => 'InApp Banner',
        'code' => 'INAPP1',
        'channel' => CampaignChannel::InApp,
        'status' => CampaignStatus::Draft,
        'audience_type' => 'all_customers',
        'message' => 'In-app message',
    ]);
    expect($action->execute($inAppCampaign))->toBe(1);

    expect(NotificationDelivery::query()->where('event_type', 'campaign.sent')->count())->toBe(5);
});
