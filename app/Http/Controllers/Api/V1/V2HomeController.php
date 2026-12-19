<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Catalog\Models\ServicePack;
use App\Domain\Customer\Models\CustomerFavoriteWorker;
use App\Domain\Customer\Models\UserAddress;
use App\Enums\BookingStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class V2HomeController extends ApiController
{
    public function home(Request $request): JsonResponse
    {
        $user = $request->user();

        $activeBooking = Booking::query()
            ->where('customer_id', $user->id)
            ->whereIn('status', [
                BookingStatus::Searching,
                BookingStatus::Assigned,
                BookingStatus::Arrived,
                BookingStatus::InProgress,
            ])
            ->latest('id')
            ->first();

        $upcomingBooking = Booking::query()
            ->where('customer_id', $user->id)
            ->where('status', BookingStatus::Pending)
            ->where('scheduled_start_at', '>', now())
            ->orderBy('scheduled_start_at')
            ->first();

        $activePacks = DB::table('customer_packs')
            ->where('user_id', $user->id)
            ->where('remaining_visits', '>', 0)
            ->where(function ($q): void {
                $q->whereNull('expires_at')->orWhere('expires_at', '>', now());
            })
            ->get();

        $usedUpPack = DB::table('customer_packs')
            ->where('user_id', $user->id)
            ->where('remaining_visits', '<=', 0)
            ->latest('id')
            ->first();

        return $this->success([
            'active_visit' => $activeBooking ? [
                'id' => $activeBooking->id,
                'booking_number' => $activeBooking->booking_number,
                'status' => $activeBooking->status->value,
                'scheduled_start_at' => $activeBooking->scheduled_start_at?->toIso8601String(),
                'scheduled_end_at' => $activeBooking->scheduled_end_at?->toIso8601String(),
            ] : null,
            'upcoming_visit' => $upcomingBooking ? [
                'id' => $upcomingBooking->id,
                'booking_number' => $upcomingBooking->booking_number,
                'status' => $upcomingBooking->status->value,
                'scheduled_start_at' => $upcomingBooking->scheduled_start_at?->toIso8601String(),
            ] : null,
            'pack_visits_left' => (int) $activePacks->sum('remaining_visits'),
            'used_up_pack' => $usedUpPack !== null,
            'help_now_eta_minutes' => 12,
        ]);
    }

    public function instantQuote(Request $request): JsonResponse
    {
        $lengths = [60, 90, 120, 180];
        $hourlyRate = 299.0;
        $now = now();
        $hour = (int) $now->format('H');
        $inLunch = $hour === 13;
        $pastClosing = $hour >= 20 || $hour < 7;

        $options = array_map(function (int $minutes) use ($hourlyRate, $inLunch, $pastClosing): array {
            $available = ! $inLunch && ! $pastClosing;
            $reason = $inLunch ? 'lunch_break' : ($pastClosing ? 'closing_time' : null);

            return [
                'duration_minutes' => $minutes,
                'eta_minutes' => $available ? 12 : null,
                'price' => round(($minutes / 60) * $hourlyRate, 2),
                'currency' => 'NPR',
                'available' => $available,
                'unavailable_reason' => $reason,
            ];
        }, $lengths);

        return $this->success([
            'eta_minutes' => (! $inLunch && ! $pastClosing) ? 12 : null,
            'options' => $options,
        ]);
    }

    public function starterPack(Request $request): JsonResponse
    {
        $pack = ServicePack::query()
            ->where('active', true)
            ->orderBy('price')
            ->first(['id', 'name', 'description', 'price', 'visit_count', 'validity_days']);

        return $this->success([
            'eligible' => $pack !== null,
            'pack' => $pack,
        ]);
    }

    public function favoriteWorkersNextSlots(Request $request): JsonResponse
    {
        $favorites = CustomerFavoriteWorker::query()
            ->where('customer_id', $request->user()->id)
            ->with('worker:id,display_name,worker_code,rating_average,availability_status')
            ->limit(10)
            ->get()
            ->map(fn ($fav): array => [
                'worker_id' => $fav->worker_id,
                'display_name' => $fav->worker?->display_name,
                'rating_average' => (float) ($fav->worker?->rating_average ?? 0),
                'next_slot_at' => now()->addMinutes(15)->toIso8601String(),
            ])
            ->values()
            ->all();

        return $this->success(['workers' => $favorites]);
    }

    public function updateHomeProfile(Request $request, UserAddress $address): JsonResponse
    {
        if ($address->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'rooms' => ['nullable', 'integer', 'min:1', 'max:20'],
            'pets' => ['nullable', 'boolean'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $address->forceFill(['home_profile' => $validated])->save();

        return $this->success([
            'address_id' => $address->id,
            'home_profile' => $address->home_profile,
        ]);
    }
}
