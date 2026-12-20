<?php

namespace Database\Seeders;

use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Coupon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServicePack;
use App\Domain\Content\Models\Blog;
use App\Domain\Customer\Models\ReferralCode;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\CouponDiscountType;
use App\Enums\UserStatus;
use App\Models\User;
use App\Settings\ReferralSettings;
use Illuminate\Database\Seeder;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class BlogSeeder extends Seeder
{
    public function run(): void
    {
        $author = User::query()->where('email', 'admin@maidora.local')->first()
            ?? User::query()->orderBy('id')->first();

        if ($author === null) {
            $author = User::query()->firstOrCreate(
                ['email' => 'editorial@maidora.local'],
                [
                    'name' => 'Maidora Editorial Team',
                    'password' => Hash::make(Str::random(40)),
                    'email_verified_at' => now(),
                    'status' => UserStatus::Active,
                ],
            );
        }

        $services = Service::query()
            ->where('active', true)
            ->whereHas('category', fn ($query) => $query->where('active', true))
            ->with([
                'category:id,name,slug',
                'packages' => fn ($query) => $query->where('active', true)->orderBy('sort_order'),
                'packages.addons' => fn ($query) => $query->where('active', true),
            ])
            ->orderBy('sort_order')
            ->get();

        $addons = Addon::query()->where('active', true)->orderBy('name')->get();

        $coupons = Coupon::query()
            ->where('is_active', true)
            ->where(fn ($query) => $query->whereNull('expires_at')->orWhere('expires_at', '>', now()))
            ->orderBy('code')
            ->get();

        $zones = ServiceZone::query()
            ->where('active', true)
            ->with('operatingHours')
            ->orderBy('name')
            ->get();

        $servicePacks = ServicePack::query()->where('is_active', true)->orderBy('price')->get();

        $referralSettings = app(ReferralSettings::class);
        $referralCode = ReferralCode::query()->where('is_active', true)->orderBy('id')->first();
        $catalogCurrency = $services->first()?->packages->first()->currency ?? 'INR';

        $blogs = [
            [
                'title' => 'Maidora Home Cleaning Services, Packages, and Prices',
                'slug' => 'maidora-home-cleaning-services-packages-and-prices',
                'excerpt' => 'The complete breakdown of Maidora services, fixed-duration packages, base prices, included scope, and optional add-ons.',
                'category' => 'Maidora Services',
                'status' => 'published',
                'published_at' => '2026-12-16',
                'content' => $this->servicesPost($services, $addons),
            ],
            [
                'title' => 'How to Book a Cleaning on Maidora, Step by Step',
                'slug' => 'how-to-book-a-cleaning-on-maidora',
                'excerpt' => 'From OTP phone verification and upfront quotes to smart dispatch and completion, here is how a Maidora booking works from start to finish.',
                'category' => 'Maidora Guides',
                'status' => 'published',
                'published_at' => '2026-12-14',
                'content' => $this->bookingStepsPost($services, $zones),
            ],
            [
                'title' => 'Maidora Coupons and Offers: How to Save on Your Next Booking',
                'slug' => 'maidora-coupons-and-offers',
                'excerpt' => 'Active Maidora coupon codes, discount values, minimum booking amounts, and usage limits explained.',
                'category' => 'Maidora Offers',
                'status' => 'published',
                'published_at' => '2026-12-12',
                'content' => $this->couponsPost($coupons, $catalogCurrency),
            ],
            [
                'title' => 'Maidora Service Areas, Dispatch Radius, and Operating Hours',
                'slug' => 'maidora-service-areas-and-hours',
                'excerpt' => 'Where Maidora currently dispatches cleaning professionals, how large each coverage zone is, and when bookings are available.',
                'category' => 'Maidora Coverage',
                'status' => 'published',
                'published_at' => '2026-12-08',
                'content' => $this->serviceAreasPost($zones),
            ],
            [
                'title' => 'Maidora Service Packs: Save on Repeat Home Cleaning',
                'slug' => 'maidora-service-packs',
                'excerpt' => 'Prepaid Maidora cleaning packs bundle multiple visits into one plan with longer validity and a lower effective price per visit.',
                'category' => 'Maidora Offers',
                'status' => 'published',
                'published_at' => '2026-12-03',
                'content' => $this->servicePacksPost($servicePacks, $catalogCurrency),
            ],
            [
                'title' => 'Refer & Earn with Maidora: Share Your Code, Earn Rewards',
                'slug' => 'refer-and-earn-with-maidora',
                'excerpt' => 'Maidora customers and workers can invite others using a personal referral code. Here are the reward amounts and rules.',
                'category' => 'Maidora Offers',
                'status' => 'published',
                'published_at' => '2026-11-25',
                'content' => $this->referralPost($referralSettings, $referralCode),
            ],
            [
                'title' => 'Inside the Maidora App: Instant Booking, Live Tracking, and Support',
                'slug' => 'inside-the-maidora-app',
                'excerpt' => 'A look at what customers and workers can do inside the Maidora mobile app, from instant booking to wallet refunds and support tickets.',
                'category' => 'Maidora Guides',
                'status' => 'draft',
                'published_at' => null,
                'content' => $this->appGuidePost(),
            ],
        ];

        foreach ($blogs as $blog) {
            Blog::query()->updateOrCreate(
                ['slug' => $blog['slug']],
                [
                    'title' => $blog['title'],
                    'excerpt' => $blog['excerpt'],
                    'content' => $blog['content'],
                    'featured_image' => null,
                    'category' => $blog['category'],
                    'status' => $blog['status'],
                    'author_id' => $author->id,
                    'published_at' => $blog['published_at'],
                ],
            );
        }
    }

    /**
     * @param  Collection<int, Service>  $services
     * @param  Collection<int, Addon>  $addons
     */
    private function servicesPost(Collection $services, Collection $addons): string
    {
        $categoryCount = $services->pluck('category.name')->filter()->unique()->count();

        $lines = [
            '<p>Maidora currently lists '.$services->count().' active cleaning services across '.$categoryCount.' categories. Every package has a fixed duration and base price shown upfront before you confirm a booking.</p>',
        ];

        foreach ($services as $service) {
            $lines[] = '<h2>'.$this->escape($service->name).'</h2>';

            if ($service->category !== null) {
                $lines[] = '<p><strong>Category:</strong> '.$this->escape($service->category->name).'</p>';
            }

            if ($service->description !== null) {
                $lines[] = '<p>'.$this->escape($service->description).'</p>';
            }

            if (is_array($service->included_items) && $service->included_items !== []) {
                $lines[] = '<h3>What is included</h3>';
                $lines[] = $this->bulletList(array_map(fn (string $item): string => $this->escape($item), $service->included_items));
            }

            if (is_array($service->excluded_items) && $service->excluded_items !== []) {
                $lines[] = '<h3>Not included</h3>';
                $lines[] = $this->bulletList(array_map(fn (string $item): string => $this->escape($item), $service->excluded_items));
            }

            $lines[] = '<h3>Packages</h3>';

            if ($service->packages->isEmpty()) {
                $lines[] = '<p>No active packages are listed for this service right now.</p>';
            } else {
                $packageItems = $service->packages->map(function ($package): string {
                    $item = '<strong>'.$this->escape($package->name).'</strong> — '
                        .$package->duration_minutes.' min — '
                        .$this->formatMoney($package->base_price, $package->currency);

                    if ($package->description !== null) {
                        $item .= ' — '.$this->escape($package->description);
                    }

                    if ($package->addons->isNotEmpty()) {
                        $item .= '<br><em>Available add-ons:</em> '.$package->addons
                            ->map(fn (Addon $addon): string => $this->escape($addon->name)
                                .' (+'.$this->formatMoney($addon->price, $addon->currency)
                                .', +'.$addon->duration_delta_minutes.' min)')
                            ->implode(', ');
                    }

                    return $item;
                })->all();

                $lines[] = $this->bulletList($packageItems);
            }
        }

        if ($addons->isNotEmpty()) {
            $lines[] = '<h2>Optional Add-ons</h2>';
            $lines[] = '<p>Eligible add-ons can be included with a package booking and add extra time to the visit.</p>';
            $lines[] = $this->bulletList($addons->map(function (Addon $addon): string {
                return '<strong>'.$this->escape($addon->name).'</strong> — '
                    .$this->formatMoney($addon->price, $addon->currency)
                    .' (+'.$addon->duration_delta_minutes.' min) — '
                    .$this->escape($addon->description);
            })->all());
        }

        $lines[] = '<p>All prices, durations, taxes, and discounts are shown in the quote breakdown inside the Maidora mobile app before you confirm.</p>';

        return implode(PHP_EOL, $lines);
    }

    /**
     * @param  Collection<int, Service>  $services
     * @param  Collection<int, ServiceZone>  $zones
     */
    private function bookingStepsPost(Collection $services, Collection $zones): string
    {
        $lines = [
            '<p>Maidora is built around quick booking, dependable dispatch, and clear accountability from arrival to completion. Here is the full flow.</p>',
            '<h2>1. Sign in with phone OTP</h2>',
            '<p>Customer accounts are verified by phone OTP in the Maidora mobile app before a booking can be placed.</p>',
            '<h2>2. Choose a service, package, and add-ons</h2>',
            '<p>Pick from the active Maidora services. Each package has a fixed duration and base price, and eligible add-ons can be attached to the visit.</p>',
        ];

        $packageLines = $services->map(function (Service $service): string {
            $packages = $service->packages
                ->map(fn ($package): string => $this->escape($package->name)
                    .' ('.$package->duration_minutes.' min, '
                    .$this->formatMoney($package->base_price, $package->currency).')')
                ->implode('; ');

            return '<strong>'.$this->escape($service->name).'</strong> — '.($packages !== '' ? $packages : 'packages coming soon');
        })->all();

        $lines[] = $this->bulletList($packageLines);

        $lines[] = '<h2>3. Confirm your address is inside a service zone</h2>';

        if ($zones->isNotEmpty()) {
            $lines[] = '<p>Maidora checks address coverage against active service zones:</p>';
            $lines[] = $this->bulletList($zones->map(fn (ServiceZone $zone): string => '<strong>'.$this->escape($zone->name).'</strong> (dispatch within '.$this->formatNumber($zone->dispatch_radius_km).' km)')->all());
        } else {
            $lines[] = '<p>Service zone coverage is checked against your saved address in the app.</p>';
        }

        $lines[] = '<h2>4. Review the upfront quote</h2>';
        $lines[] = '<p>Before confirming, the app shows the total duration and a complete price breakdown—base package, add-ons, taxes, and any applicable discounts.</p>';
        $lines[] = '<h2>5. Pick instant booking or a scheduled slot</h2>';
        $lines[] = '<p>Choose Instant Booking for immediate dispatch of nearby online professionals, or select a future Scheduled slot that fits your routine. Availability depends on your zone and the minimum notice window for the chosen service.</p>';
        $lines[] = '<h2>6. Smart dispatch and arrival</h2>';
        $lines[] = '<p>Nearby eligible, verified professionals receive the offer. Once a worker is assigned, you can track arrival status in the app and confirm the start of the job.</p>';
        $lines[] = '<h2>7. Completion, rating, and support</h2>';
        $lines[] = '<p>Services follow a checklist-backed scope. After completion you can pay transparently, rate the professional, or raise a support issue from the booking detail screen. If a cancellation or refund is approved, it can go back to the original payment method or your Maidora customer wallet, depending on the payment type and preference.</p>';

        return implode(PHP_EOL, $lines);
    }

    /**
     * @param  Collection<int, Coupon>  $coupons
     */
    private function couponsPost(Collection $coupons, string $currency): string
    {
        if ($coupons->isEmpty()) {
            return '<p>There are no active Maidora coupons available right now. Check the app again soon for new offers.</p>';
        }

        $lines = [
            '<p>Maidora coupons are applied at checkout in the mobile app. Here are the currently active promo codes and their rules.</p>',
        ];

        foreach ($coupons as $coupon) {
            $lines[] = '<h2>'.$this->escape($coupon->code).' — '.$this->escape($coupon->name).'</h2>';

            if ($coupon->description !== null) {
                $lines[] = '<p>'.$this->escape($coupon->description).'</p>';
            }

            $details = [];

            if ($coupon->discount_type === CouponDiscountType::Percentage) {
                $details[] = 'Discount: '.$this->formatNumber($coupon->discount_value).'% off';
            } else {
                $details[] = 'Discount: '.$this->formatMoney($coupon->discount_value, $currency).' off';
            }

            if ($coupon->max_discount_amount !== null) {
                $details[] = 'Maximum discount: '.$this->formatMoney($coupon->max_discount_amount, $currency);
            }

            if ($coupon->min_booking_amount !== null) {
                $details[] = 'Minimum booking amount: '.$this->formatMoney($coupon->min_booking_amount, $currency);
            }

            if ($coupon->first_booking_only) {
                $details[] = 'Valid on first booking only';
            }

            $details[] = $coupon->usage_limit_per_user !== null
                ? 'Usage limit: '.$coupon->usage_limit_per_user.' time(s) per user'
                : 'Usage limit: no per-user cap';

            $details[] = $coupon->usage_limit_total !== null
                ? 'Total uses available: '.$coupon->usage_limit_total
                : 'Total uses available: no overall cap';

            if ($coupon->expires_at !== null) {
                $details[] = 'Expires on: '.$coupon->expires_at->toDateString();
            }

            $lines[] = $this->bulletList(array_map(fn (string $item): string => $this->escape($item), $details));
        }

        $lines[] = '<p>Enter the code on the quote screen in the Maidora app to see the exact discount for your selected service and add-ons.</p>';

        return implode(PHP_EOL, $lines);
    }

    /**
     * @param  Collection<int, ServiceZone>  $zones
     */
    private function serviceAreasPost(Collection $zones): string
    {
        if ($zones->isEmpty()) {
            return '<p>Maidora service zones are being configured. Check back soon for coverage in your area.</p>';
        }

        $lines = [
            '<p>Maidora organizes dispatch coverage into service zones. When you book, the app checks your address against the active zone and its dispatch radius.</p>',
        ];

        $weekdayNames = [
            1 => 'Monday',
            2 => 'Tuesday',
            3 => 'Wednesday',
            4 => 'Thursday',
            5 => 'Friday',
            6 => 'Saturday',
            7 => 'Sunday',
        ];

        foreach ($zones as $zone) {
            $lines[] = '<h2>'.$this->escape($zone->name).' ('.$this->escape($zone->code).')</h2>';

            $hours = $zone->operatingHours
                ->mapWithKeys(fn ($hour): array => [
                    ($weekdayNames[$hour->weekday] ?? 'Day '.$hour->weekday) => $hour->is_closed
                        ? 'Closed'
                        : substr((string) $hour->opens_at, 0, 5).'–'.substr((string) $hour->closes_at, 0, 5),
                ])
                ->all();

            $details = [
                'Dispatch radius: '.$this->formatNumber($zone->dispatch_radius_km).' km from zone center',
                'Timezone: '.$zone->timezone,
            ];

            $lines[] = $this->bulletList(array_map(fn (string $item): string => $this->escape($item), $details));

            if ($hours !== []) {
                $lines[] = '<h3>Operating hours</h3>';
                $uniqueHours = array_values(array_unique($hours));

                if (count($hours) === 7 && count($uniqueHours) === 1) {
                    $lines[] = $this->bulletList([$this->escape('Daily: '.$uniqueHours[0])]);
                } else {
                    $lines[] = $this->bulletList(array_map(
                        fn (string $day, string $range): string => $this->escape($day.': '.$range),
                        array_keys($hours),
                        array_values($hours),
                    ));
                }
            }
        }

        $lines[] = '<p>Enter your address in the Maidora app to confirm coverage before choosing a package and slot.</p>';

        return implode(PHP_EOL, $lines);
    }

    /**
     * @param  Collection<int, ServicePack>  $servicePacks
     */
    private function servicePacksPost(Collection $servicePacks, string $currency): string
    {
        if ($servicePacks->isEmpty()) {
            return '<p>Maidora service packs are not active right now. Browse standard packages in the app in the meantime.</p>';
        }

        $lines = [
            '<p>Maidora service packs bundle multiple visits into a single prepaid plan, so regular cleaning is simpler to schedule.</p>',
        ];

        foreach ($servicePacks as $pack) {
            $lines[] = '<h2>'.$this->escape($pack->name).'</h2>';

            if ($pack->description !== null) {
                $lines[] = '<p>'.$this->escape($pack->description).'</p>';
            }

            $details = [
                'Included visits: '.$pack->visit_count,
                'Duration per visit: '.$pack->duration_minutes.' min',
                'Validity: '.$pack->validity_days.' days',
                'Pack price: '.$this->formatMoney($pack->price, $currency),
            ];

            if ($pack->original_price > 0) {
                $details[] = 'Original price: '.$this->formatMoney($pack->original_price, $currency);
            }

            $lines[] = $this->bulletList(array_map(fn (string $item): string => $this->escape($item), $details));
        }

        $lines[] = '<p>Service packs are used with the standard Maidora booking flow in the app, subject to active service zone availability.</p>';

        return implode(PHP_EOL, $lines);
    }

    private function referralPost(ReferralSettings $settings, ?ReferralCode $sampleCode): string
    {
        if (! $settings->referrals_enabled) {
            return '<p>The Maidora referral program is currently paused. Check back later for new referral rewards.</p>';
        }

        $lines = [
            '<p>Maidora customers and workers can invite others to the platform using their personal referral code. When a referred booking qualifies, referral rewards are tracked against the code.</p>',
            '<h2>Referral rewards</h2>',
            $this->bulletList([
                'Customer referral reward: '.$this->escape($this->formatMoney($settings->customer_reward_amount, $settings->reward_currency)),
                'Worker referral reward: '.$this->escape($this->formatMoney($settings->worker_reward_amount, $settings->reward_currency)),
                'Minimum qualifying booking amount: '.$this->escape($this->formatMoney($settings->min_booking_amount, $settings->reward_currency)),
                'Reward currency: '.$this->escape($settings->reward_currency),
            ]),
            '<h2>Where to find your code</h2>',
            '<p>Open the Refer &amp; Earn section of the Maidora app to copy and share your personal code.',
        ];

        if ($sampleCode !== null) {
            $lines[count($lines) - 1] .= ' Referral codes follow the format MAIDORA followed by the account ID — for example, <strong>'
                .$this->escape($sampleCode->code).'</strong>.';
        }

        $lines[count($lines) - 1] .= '</p>';

        return implode(PHP_EOL, $lines);
    }

    private function appGuidePost(): string
    {
        return implode(PHP_EOL, [
            '<h2>Built for on-demand home cleaning</h2>',
            '<p>Maidora mobile apps are designed for quick booking, dependable dispatch, and clear accountability. Customers sign in with phone OTP, choose a service package and any add-ons, and review an upfront quote before confirming.</p>',
            '<h2>Instant or scheduled bookings</h2>',
            '<p>Bookers can request immediate dispatch of nearby online professionals or reserve a future slot that fits their routine. Once confirmed, nearby eligible verified workers receive the job offer, and the assigned worker\'s arrival can be tracked in the app.</p>',
            '<h2>Verified professionals and clear scope</h2>',
            '<p>Every worker completes identity verification, document review, and service eligibility approval before receiving job offers. Services are executed against a checklist-backed scope, so both customers and workers know what is included.</p>',
            '<h2>Payments, wallet, and support</h2>',
            '<p>Prices are shown upfront with base package, add-ons, taxes, and discounts. Approved refunds can be credited back to the original payment method or the Maidora customer wallet. After a visit, customers can rate the professional or raise a support issue directly from the booking detail screen.</p>',
            '<h2>For workers</h2>',
            '<p>Verified workers receive clear schedules, job details, and timely payouts under structured compensation plans, with support tools like availability, shifts, and time-off requests.</p>',
            '<p>Download the Maidora app on Android or iOS to get started.</p>',
        ]);
    }

    /**
     * @param  array<int, string>  $items
     */
    private function bulletList(array $items): string
    {
        if ($items === []) {
            return '';
        }

        $lines = ['<ul>'];

        foreach ($items as $item) {
            $lines[] = '<li>'.$item.'</li>';
        }

        $lines[] = '</ul>';

        return implode(PHP_EOL, $lines);
    }

    private function formatMoney(int|float|string $amount, string $currency): string
    {
        $symbol = match (strtoupper($currency)) {
            'INR' => '₹',
            'NPR' => 'Rs. ',
            'USD' => '$',
            default => strtoupper($currency).' ',
        };

        return $symbol.$this->formatNumber($amount);
    }

    private function formatNumber(int|float|string $amount): string
    {
        $value = (float) $amount;
        $isWhole = abs($value - round($value)) < 0.0001;

        return number_format($value, $isWhole ? 0 : 2);
    }

    private function escape(?string $value): string
    {
        return e((string) ($value ?? ''));
    }
}
