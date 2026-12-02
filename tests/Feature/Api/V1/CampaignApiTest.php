<?php

use App\Domain\Catalog\Models\Campaign;
use App\Domain\Catalog\Models\Coupon;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\CampaignChannel;
use App\Enums\CampaignStatus;
use App\Enums\CouponDiscountType;

test('api returns active campaigns filtered by audience and zone and hides inactive or expired ones', function () {
    $zoneA = ServiceZone::factory()->create(['active' => true]);
    $zoneB = ServiceZone::factory()->create(['active' => true]);

    $coupon = Coupon::query()->create([
        'code' => 'LIVE20',
        'name' => 'Live 20% Off',
        'discount_type' => CouponDiscountType::Percentage,
        'discount_value' => 20,
        'first_booking_only' => false,
        'is_active' => true,
    ]);

    $customerCampaign = Campaign::query()->create([
        'name' => 'Customer Zone A Offer',
        'code' => 'CUST_ZA',
        'channel' => CampaignChannel::InApp,
        'status' => CampaignStatus::Active,
        'audience_type' => 'all_customers',
        'coupon_id' => $coupon->id,
        'message' => '20% off in Zone A',
        'starts_at' => now()->subDay(),
        'ends_at' => now()->addDay(),
    ]);
    $customerCampaign->zones()->sync([$zoneA->id]);

    $workerCampaign = Campaign::query()->create([
        'name' => 'Worker Bonus',
        'code' => 'WORK_ALL',
        'channel' => CampaignChannel::Push,
        'status' => CampaignStatus::Active,
        'audience_type' => 'all_workers',
        'message' => 'Weekend bonus for workers',
    ]);

    $draftCampaign = Campaign::query()->create([
        'name' => 'Draft Promo',
        'code' => 'DRAFT1',
        'channel' => CampaignChannel::Push,
        'status' => CampaignStatus::Draft,
        'audience_type' => 'all_customers',
        'message' => 'Not live yet',
    ]);

    $this->getJson(route('api.v1.campaigns.index'))
        ->assertOk()
        ->assertJsonCount(2, 'data');

    $this->getJson(route('api.v1.campaigns.index', ['audience' => 'customer', 'zone_id' => $zoneA->id]))
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.code', 'CUST_ZA')
        ->assertJsonPath('data.0.coupon.code', 'LIVE20');

    $this->getJson(route('api.v1.campaigns.index', ['audience' => 'customer', 'zone_id' => $zoneB->id]))
        ->assertOk()
        ->assertJsonCount(0, 'data');

    $this->getJson(route('api.v1.campaigns.index', ['audience' => 'worker']))
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.code', 'WORK_ALL');

    $this->getJson(route('api.v1.campaigns.show', $workerCampaign))
        ->assertOk()
        ->assertJsonPath('data.code', 'WORK_ALL');

    $this->getJson(route('api.v1.campaigns.show', $draftCampaign))
        ->assertNotFound();
});
