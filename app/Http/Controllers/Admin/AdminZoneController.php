<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Booking\Models\Booking;
use App\Domain\Zone\Actions\CreateServiceZoneAction;
use App\Domain\Zone\Actions\UpdateServiceZoneAction;
use App\Domain\Zone\Models\ServiceZone;
use App\Domain\Zone\Models\ZoneOperatingHour;
use App\Domain\Zone\Models\ZoneWaitlist;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreServiceZoneRequest;
use App\Http\Requests\Admin\UpdateServiceZoneRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Nnjeim\World\Models\Timezone;
use Throwable;

class AdminZoneController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('zones.manage');

        $zones = ServiceZone::query()
            ->with('operatingHours')
            ->orderBy('name')
            ->get()
            ->map(fn (ServiceZone $zone): array => [
                'id' => $zone->id,
                'name' => $zone->name,
                'code' => $zone->code,
                'active' => $zone->active,
                'center_latitude' => (float) $zone->center_latitude,
                'center_longitude' => (float) $zone->center_longitude,
                'dispatch_radius_km' => (float) $zone->dispatch_radius_km,
                'geometry' => $zone->geometry,
                'timezone' => $zone->timezone,
                'operating_hours' => $zone->operatingHours->map(fn (ZoneOperatingHour $hour): array => [
                    'weekday' => $hour->weekday,
                    'opens_at' => substr($hour->opens_at, 0, 5),
                    'closes_at' => substr($hour->closes_at, 0, 5),
                    'is_closed' => $hour->is_closed,
                ])->values()->all(),
            ]);

        $timezones = [];

        try {
            $timezones = Timezone::query()
                ->orderBy('name')
                ->pluck('name')
                ->unique()
                ->values()
                ->all();
        } catch (Throwable) {
            // Fall back to empty option lists if world tables are not migrated yet.
        }

        return Inertia::render('admin/zones/index', [
            'zones' => $zones,
            'timezones' => $timezones,
        ]);
    }

    public function waitlists(): Response
    {
        Gate::authorize('zones.manage');

        $waitlists = ZoneWaitlist::query()
            ->with('user:id,name,phone,email')
            ->orderByDesc('created_at')
            ->paginate(15)
            ->through(fn ($waitlist): array => [
                'id' => $waitlist->id,
                'user_id' => $waitlist->user_id,
                'user_name' => $waitlist->user_id !== null ? $waitlist->user->name : null,
                'user_phone' => $waitlist->user_id !== null ? $waitlist->user->phone : null,
                'user_email' => $waitlist->user_id !== null ? $waitlist->user->email : null,
                'phone' => $waitlist->phone,
                'pincode' => $waitlist->pincode,
                'latitude' => (float) $waitlist->latitude,
                'longitude' => (float) $waitlist->longitude,
                'created_at' => $waitlist->created_at->toIso8601String(),
            ]);

        return Inertia::render('admin/zones/waitlists/index', [
            'waitlists' => $waitlists,
        ]);
    }

    public function store(
        StoreServiceZoneRequest $request,
        CreateServiceZoneAction $createServiceZone,
    ): RedirectResponse {
        $createServiceZone->execute($request->validated());

        return back()->with('success', __('messages.zone.created'));
    }

    public function update(
        UpdateServiceZoneRequest $request,
        ServiceZone $zone,
        UpdateServiceZoneAction $updateServiceZone,
    ): RedirectResponse {
        $updated = $updateServiceZone->execute($zone, $request->validated());

        return back()->with('success', __('messages.zone.updated', ['name' => $updated->name]));
    }

    public function destroy(ServiceZone $zone): RedirectResponse
    {
        Gate::authorize('zones.manage');

        // Prevent deletion if bookings exist for this zone
        $bookingCount = Booking::query()
            ->where('zone_id', $zone->id)
            ->count();

        if ($bookingCount > 0) {
            return back()->with('error', __('messages.zone.cannot_delete_with_bookings', ['name' => $zone->name, 'count' => $bookingCount]));
        }

        $zone->delete();

        return back()->with('success', __('messages.zone.deleted', ['name' => $zone->name]));
    }
}
