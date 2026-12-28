<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingItem;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Compensation\Actions\RebuildDailyWorkerEarningStatementAction;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Payment\Models\CustomerWallet;
use App\Domain\Payment\Models\Payment;
use App\Domain\ServiceExecution\Models\ServiceExecution;
use App\Domain\Support\Models\BookingWorkerReview;
use App\Domain\Support\Models\CustomerReview;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\LedgerDirection;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Enums\WorkerEarningSourceType;
use App\Enums\WorkerEarningStatus;
use App\Models\User;
use App\Settings\PricingSettings;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class WorkflowDemoSeeder extends Seeder
{
    public function run(): void
    {
        $zone = ServiceZone::query()->where('active', true)->first() ?? ServiceZone::query()->first();
        $service = Service::query()->where('active', true)->first() ?? Service::query()->first();
        $package = ($service
            ? ServicePackage::query()->where('service_id', $service->id)->where('active', true)->first()
            : null) ?? ServicePackage::query()->first();

        if ($zone === null || $service === null) {
            $this->command?->warn(sprintf(
                'Missing prerequisite data (zones: %d, services: %d).',
                ServiceZone::query()->count(),
                Service::query()->count(),
            ));

            return;
        }

        $pricing = app(PricingSettings::class);
        $currency = default_currency();
        $subtotal = (float) ($package?->base_price ?? $pricing->base_hourly_rate ?? 499.00);
        $durationMinutes = (int) ($package?->duration_minutes ?? 60);
        $itemName = $package?->name ?? $service->name;

        $platformFee = $pricing->platform_fee_type === 'percentage'
            ? round($subtotal * ((float) $pricing->platform_fee_amount / 100), 2)
            : round((float) $pricing->platform_fee_amount, 2);
        $taxRate = (float) $pricing->default_tax_rate;
        $taxable = $subtotal + $platformFee;
        $taxTotal = $taxRate > 0 ? round($taxable * ($taxRate / 100), 2) : 0.0;
        $amount = $pricing->default_tax_mode === 'inclusive'
            ? round($taxable, 2)
            : round($taxable + $taxTotal, 2);
        $amountMinor = (int) round($amount * 100);

        $pricingSnapshot = [
            'currency' => $currency,
            'subtotal' => $subtotal,
            'addon_total' => 0,
            'discount_total' => 0,
            'platform_fee' => $platformFee,
            'platform_fee_type' => $pricing->platform_fee_type,
            'tax_label' => $pricing->tax_label,
            'tax_mode' => $pricing->default_tax_mode,
            'tax_rate' => $taxRate,
            'tax_total' => $taxTotal,
            'total' => $amount,
            'duration_minutes' => $durationMinutes,
        ];

        $customer = User::query()->firstOrCreate(
            ['phone' => '+919900000001'],
            [
                'name' => 'Demo Workflow Customer',
                'email' => 'workflow.customer@maidora.test',
                'app_type' => 'customer',
                'password' => Hash::make('password'),
                'status' => UserStatus::Active,
                'phone_verified_at' => now(),
                'email_verified_at' => now(),
            ],
        );

        CustomerProfile::query()->firstOrCreate(
            ['user_id' => $customer->id],
            ['display_name' => $customer->name],
        );

        CustomerWallet::query()->firstOrCreate(
            ['customer_id' => $customer->id],
            [
                'currency' => $currency,
                'balance' => '500.00',
                'is_frozen' => false,
            ],
        );

        $address = UserAddress::query()->firstOrCreate(
            ['user_id' => $customer->id, 'label' => 'Home'],
            [
                'address_text' => '12 Demo Street, Central Zone',
                'latitude' => 28.63256,
                'longitude' => 77.045744,
                'zone_id' => $zone->id,
                'instructions' => 'Ring bell twice',
                'home_profile' => [
                    'home_size' => '2bhk',
                    'rooms' => 2,
                    'people' => 3,
                    'bathrooms' => 2,
                    'balconies' => 1,
                    'pets' => false,
                ],
                'home_preferences' => [
                    'ring_bell' => true,
                    'call_on_arrival' => true,
                ],
                'is_default' => true,
            ],
        );

        $workerUser = User::query()->firstOrCreate(
            ['phone' => '+919900000002'],
            [
                'name' => 'Demo Workflow Worker',
                'email' => 'workflow.worker@maidora.test',
                'app_type' => 'worker',
                'password' => Hash::make('password'),
                'status' => UserStatus::Active,
                'phone_verified_at' => now(),
                'email_verified_at' => now(),
            ],
        );

        $worker = WorkerProfile::query()->firstOrCreate(
            ['user_id' => $workerUser->id],
            [
                'worker_code' => 'WRK-DEMO-01',
                'display_name' => $workerUser->name,
                'home_zone_id' => $zone->id,
                'approval_status' => WorkerApprovalStatus::Approved,
                'availability_status' => WorkerAvailabilityStatus::Online,
                'approved_at' => now(),
                'instant_enabled' => true,
            ],
        );

        // 1. Completed Instant Booking + Payment + Earning
        $instantBooking = Booking::query()->updateOrCreate(
            ['booking_number' => 'BK-DEMO-INSTANT-01'],
            [
                'customer_id' => $customer->id,
                'address_id' => $address->id,
                'zone_id' => $zone->id,
                'booking_type' => BookingType::Instant,
                'status' => BookingStatus::Completed,
                'currency' => $currency,
                'subtotal' => $subtotal,
                'addon_total' => 0,
                'discount_total' => 0,
                'tax_total' => $taxTotal,
                'total_amount' => $amount,
                'pricing_snapshot' => $pricingSnapshot,
                'duration_minutes' => $durationMinutes,
                'address_snapshot' => [
                    'label' => $address->label,
                    'address_text' => $address->address_text,
                    'latitude' => (float) $address->latitude,
                    'longitude' => (float) $address->longitude,
                ],
            ],
        );

        BookingItem::query()->firstOrCreate(
            ['booking_id' => $instantBooking->id, 'service_id' => $service->id],
            [
                'item_type' => 'package',
                'name_snapshot' => $itemName,
                'unit_price' => $amount,
                'quantity' => 1,
                'total_price' => $amount,
                'duration_minutes' => $durationMinutes,
            ],
        );

        BookingAssignment::query()->firstOrCreate(
            ['booking_id' => $instantBooking->id, 'worker_id' => $worker->id],
            [
                'status' => BookingAssignmentStatus::Completed,
                'offer_token' => (string) Str::uuid(),
                'offer_round' => 1,
                'offered_at' => now()->subHours(3),
                'expires_at' => now()->subHours(2),
                'responded_at' => now()->subHours(3)->addMinutes(2),
            ],
        );

        if (! $instantBooking->statusHistory()->exists()) {
            $base = now()->subHours(3)->subMinutes(10);
            $steps = [
                [null, BookingStatus::Pending, 'customer', $customer->id, 'booking_created', 0],
                [BookingStatus::Pending, BookingStatus::Searching, 'system', null, 'dispatch_started', 1],
                [BookingStatus::Searching, BookingStatus::Assigned, 'system', null, 'offer_sent', 2],
                [BookingStatus::Assigned, BookingStatus::Accepted, 'worker', $workerUser->id, 'offer_accepted', 4],
                [BookingStatus::Accepted, BookingStatus::Arriving, 'worker', $workerUser->id, 'worker_arriving', 15],
                [BookingStatus::Arriving, BookingStatus::Arrived, 'worker', $workerUser->id, 'worker_arrived', 30],
                [BookingStatus::Arrived, BookingStatus::InProgress, 'worker', $workerUser->id, 'service_started', 40],
                [BookingStatus::InProgress, BookingStatus::Completed, 'worker', $workerUser->id, 'service_completed', 100],
            ];

            foreach ($steps as [$from, $to, $actorType, $actorId, $reason, $mins]) {
                BookingStatusHistory::query()->create([
                    'booking_id' => $instantBooking->id,
                    'from_status' => $from,
                    'to_status' => $to,
                    'actor_type' => $actorType,
                    'actor_id' => $actorId,
                    'reason_code' => $reason,
                    'created_at' => $base->copy()->addMinutes($mins),
                ]);
            }
        }

        ServiceExecution::query()->firstOrCreate(
            ['booking_id' => $instantBooking->id],
            [
                'worker_id' => $worker->id,
                'arrival_at' => now()->subHours(2)->subMinutes(40),
                'arrival_verification_method' => 'gps',
                'start_at' => now()->subHours(2)->subMinutes(30),
                'customer_pin_verified_at' => now()->subHours(2)->subMinutes(30),
                'finish_at' => now()->subHours(1),
            ],
        );

        Payment::query()->firstOrCreate(
            ['booking_id' => $instantBooking->id, 'provider_payment_id' => 'PAY-DEMO-INSTANT-01'],
            [
                'customer_id' => $customer->id,
                'payment_reference' => 'PAY-DEMO-INSTANT-01',
                'provider' => 'cash',
                'payment_method' => PaymentMethod::Cash,
                'currency' => $currency,
                'amount' => $amount,
                'status' => PaymentStatus::Paid,
                'idempotency_key' => 'demo-instant-pay-01',
                'paid_at' => now()->subHours(1),
            ],
        );

        WorkerEarningEntry::query()->firstOrCreate(
            [
                'idempotency_key' => 'demo-earning-instant-01',
            ],
            [
                'worker_profile_id' => $worker->id,
                'source_type' => WorkerEarningSourceType::Booking,
                'source_id' => $instantBooking->id,
                'booking_id' => $instantBooking->id,
                'direction' => LedgerDirection::Credit,
                'amount_minor' => (int) round($amountMinor * 0.85),
                'currency' => $currency,
                'status' => WorkerEarningStatus::Available,
                'policy_snapshot' => [
                    'source' => 'workflow_demo_seeder',
                    'gross_minor' => $amountMinor,
                    'commission_percent' => 15,
                ],
                'notes' => "Demo instant booking {$instantBooking->booking_number}",
                'earned_at' => now()->subHours(1),
            ],
        );

        app(RebuildDailyWorkerEarningStatementAction::class)->execute($worker->id, now(), $currency);

        // Customer -> Worker review
        BookingWorkerReview::query()->firstOrCreate(
            ['booking_id' => $instantBooking->id, 'worker_profile_id' => $worker->id],
            [
                'customer_id' => $customer->id,
                'rating' => 5,
                'comment' => 'Arrived on time and cleaned thoroughly. Great service!',
                'tags' => ['punctual', 'thorough', 'polite'],
            ],
        );

        // Worker -> Customer review
        CustomerReview::query()->firstOrCreate(
            ['booking_id' => $instantBooking->id, 'customer_id' => $customer->id],
            [
                'worker_profile_id' => $worker->id,
                'rating' => 5,
                'comment' => 'Very cooperative customer and clear instructions.',
                'tags' => ['polite', 'clear_instructions'],
                'is_published' => true,
            ],
        );

        // 2. Upcoming Scheduled Booking
        $scheduledStart = now()->addDay()->setTime(10, 0);
        $scheduledBooking = Booking::query()->updateOrCreate(
            ['booking_number' => 'BK-DEMO-SCHED-01'],
            [
                'customer_id' => $customer->id,
                'address_id' => $address->id,
                'zone_id' => $zone->id,
                'booking_type' => BookingType::Scheduled,
                'status' => BookingStatus::Accepted,
                'currency' => $currency,
                'subtotal' => $subtotal,
                'addon_total' => 0,
                'discount_total' => 0,
                'tax_total' => $taxTotal,
                'total_amount' => $amount,
                'pricing_snapshot' => $pricingSnapshot,
                'duration_minutes' => $durationMinutes,
                'scheduled_start_at' => $scheduledStart,
                'scheduled_end_at' => $scheduledStart->copy()->addMinutes($durationMinutes),
                'address_snapshot' => [
                    'label' => $address->label,
                    'address_text' => $address->address_text,
                    'latitude' => (float) $address->latitude,
                    'longitude' => (float) $address->longitude,
                ],
            ],
        );

        BookingItem::query()->firstOrCreate(
            ['booking_id' => $scheduledBooking->id, 'service_id' => $service->id],
            [
                'item_type' => 'package',
                'name_snapshot' => $itemName,
                'unit_price' => $amount,
                'quantity' => 1,
                'total_price' => $amount,
                'duration_minutes' => $durationMinutes,
            ],
        );

        BookingAssignment::query()->firstOrCreate(
            ['booking_id' => $scheduledBooking->id, 'worker_id' => $worker->id],
            [
                'status' => BookingAssignmentStatus::Accepted,
                'offer_token' => (string) Str::uuid(),
                'offer_round' => 1,
                'offered_at' => now()->subMinutes(10),
                'expires_at' => now()->addHour(),
                'responded_at' => now()->subMinutes(8),
            ],
        );

        if (! $scheduledBooking->statusHistory()->exists()) {
            $base = now()->subMinutes(15);
            $steps = [
                [null, BookingStatus::Pending, 'customer', $customer->id, 'booking_created', 0],
                [BookingStatus::Pending, BookingStatus::Searching, 'system', null, 'dispatch_started', 2],
                [BookingStatus::Searching, BookingStatus::Assigned, 'system', null, 'offer_sent', 5],
                [BookingStatus::Assigned, BookingStatus::Accepted, 'worker', $workerUser->id, 'offer_accepted', 7],
            ];

            foreach ($steps as [$from, $to, $actorType, $actorId, $reason, $mins]) {
                BookingStatusHistory::query()->create([
                    'booking_id' => $scheduledBooking->id,
                    'from_status' => $from,
                    'to_status' => $to,
                    'actor_type' => $actorType,
                    'actor_id' => $actorId,
                    'reason_code' => $reason,
                    'created_at' => $base->copy()->addMinutes($mins),
                ]);
            }
        }

        $this->command?->info('WorkflowDemoSeeder complete: created demo customer, worker, completed instant booking (payment + earning), and upcoming scheduled booking.');
    }
}
