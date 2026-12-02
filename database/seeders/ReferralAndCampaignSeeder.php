<?php

namespace Database\Seeders;

use App\Domain\Catalog\Models\Campaign;
use App\Domain\Catalog\Models\Coupon;
use App\Domain\Customer\Models\ReferralCode;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\CampaignChannel;
use App\Enums\CampaignStatus;
use App\Models\User;
use Illuminate\Database\Seeder;

class ReferralAndCampaignSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $welcomeCouponId = Coupon::query()->where('code', 'WELCOME20')->value('id');
        $zoneIds = ServiceZone::query()->limit(2)->pluck('id')->all();

        $campaigns = [
            [
                'name' => 'Welcome First Booking Push',
                'code' => 'WELCOME_PUSH',
                'description' => 'Push reminder for newly registered customers.',
                'channel' => CampaignChannel::Push,
                'status' => CampaignStatus::Active,
                'audience_type' => 'new_customers',
                'coupon_id' => $welcomeCouponId,
                'subject' => 'Get 20% off your first Maidora clean',
                'message' => 'Use code WELCOME20 on your first home cleaning booking today.',
                'starts_at' => now()->subDay(),
                'ends_at' => now()->addMonths(3),
                'zone_ids' => $zoneIds,
            ],
            [
                'name' => 'Weekend Deep Clean Email',
                'code' => 'WEEKEND_CLEAN',
                'description' => 'Email campaign targeting repeat customers.',
                'channel' => CampaignChannel::Email,
                'status' => CampaignStatus::Scheduled,
                'audience_type' => 'repeat_customers',
                'coupon_id' => null,
                'subject' => 'Book your weekend deep clean early',
                'message' => 'Reserve your preferred slot before weekend capacity fills up.',
                'starts_at' => now()->addDay(),
                'ends_at' => now()->addMonth(),
                'zone_ids' => [],
            ],
        ];

        foreach ($campaigns as $data) {
            $targetZones = $data['zone_ids'];
            unset($data['zone_ids']);

            $campaign = Campaign::query()->updateOrCreate(
                ['code' => $data['code']],
                $data,
            );

            $campaign->zones()->sync($targetZones);
        }

        $sampleUser = User::query()->orderBy('id')->first();
        if ($sampleUser !== null) {
            ReferralCode::query()->updateOrCreate(
                ['user_id' => $sampleUser->id],
                [
                    'code' => 'MAIDORA'.str_pad((string) $sampleUser->id, 4, '0', STR_PAD_LEFT),
                    'is_active' => true,
                ],
            );
        }
    }
}
