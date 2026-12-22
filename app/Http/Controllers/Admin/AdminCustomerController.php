<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Booking\Models\Booking;
use App\Domain\Customer\Actions\UpdateCustomerAction;
use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Customer\Models\UserAddress;
use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminCustomerController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('customers.view');

        $search = trim((string) $request->string('search'));
        $status = trim((string) $request->string('status'));

        $customers = CustomerProfile::query()
            ->whereDoesntHave('user.workerProfile')
            ->with(['user' => fn ($query) => $query->withCount('addresses')])
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($sub) use ($search): void {
                    $sub->where('display_name', 'like', "%{$search}%")
                        ->orWhereHas('user', function ($u) use ($search): void {
                            $u->where('phone', 'like', "%{$search}%")
                                ->orWhere('email', 'like', "%{$search}%")
                                ->orWhere('name', 'like', "%{$search}%");
                        });
                });
            })
            ->when($status !== '', function ($query) use ($status): void {
                $query->whereHas('user', fn ($u) => $u->where('status', $status));
            })
            ->latest('id')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (CustomerProfile $profile): array => [
                'id' => $profile->id,
                'user_id' => $profile->user_id,
                'display_name' => $profile->display_name ?? $profile->user->name ?? 'Customer',
                'phone' => demo_mask_phone($profile->user?->phone),
                'email' => demo_mask_email($profile->user?->email),
                'status' => $profile->user?->status->value ?? UserStatus::Active->value,
                'addresses_count' => $profile->user->addresses_count ?? 0,
                'created_at' => format_date($profile->created_at),
                'created_at_formatted' => format_date($profile->created_at),
            ]);

        return Inertia::render('admin/customers/index', [
            'customers' => $customers,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    public function show(CustomerProfile $customer): Response
    {
        Gate::authorize('customers.view');

        $customer->load([
            'user.addresses.zone:id,name,code',
        ]);

        $user = $customer->user;

        return Inertia::render('admin/customers/show', [
            'customer' => [
                'id' => $customer->id,
                'user_id' => $customer->user_id,
                'display_name' => $customer->display_name ?? $user->name ?? 'Customer',
                'phone' => demo_mask_phone($user?->phone),
                'email' => demo_mask_email($user?->email),
                'status' => $user?->status->value ?? UserStatus::Active->value,
                'created_at' => format_date($customer->created_at),
                'addresses' => $user?->addresses->map(fn (UserAddress $addr): array => [
                    'id' => $addr->id,
                    'label' => $addr->label,
                    'address_text' => $addr->address_text,
                    'latitude' => (float) $addr->latitude,
                    'longitude' => (float) $addr->longitude,
                    'zone_name' => $addr->zone?->name,
                    'is_default' => $addr->is_default,
                ])->values()->all() ?? [],
            ],
        ]);
    }

    public function updateStatus(Request $request, CustomerProfile $customer): RedirectResponse
    {
        Gate::authorize('customers.manage');

        $validated = $request->validate([
            'status' => ['required', Rule::in([UserStatus::Active->value, UserStatus::Blocked->value])],
            'reason' => ['nullable', 'string', 'max:500'],
        ]);

        $user = $customer->user;
        $targetStatus = UserStatus::from((string) $validated['status']);

        if ($user !== null) {
            $before = $user->status->value;
            $user->forceFill(['status' => $targetStatus])->save();

            if ($targetStatus === UserStatus::Blocked) {
                $user->tokens()->delete();
            }

            activity('customers')
                ->causedBy($request->user())
                ->performedOn($customer)
                ->withProperties([
                    'before_status' => $before,
                    'after_status' => $targetStatus->value,
                    'reason' => $validated['reason'] ?? null,
                ])
                ->log("Updated customer status to {$targetStatus->value}");
        }

        return back()->with('success', 'Customer account status updated.');
    }

    public function update(
        Request $request,
        CustomerProfile $customer,
        UpdateCustomerAction $action,
    ): RedirectResponse {
        Gate::authorize('customers.manage');

        $validated = $request->validate([
            'display_name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:32', Rule::unique('users', 'phone')->ignore($customer->user_id)],
            'email' => ['nullable', 'email', 'max:255', Rule::unique('users', 'email')->ignore($customer->user_id)],
            'status' => ['required', Rule::in([UserStatus::Active->value, UserStatus::Blocked->value])],
        ]);

        $action->execute($customer, $validated);

        return back()->with('success', 'Customer updated.');
    }

    public function destroy(CustomerProfile $customer): RedirectResponse
    {
        Gate::authorize('customers.manage');

        if (Booking::query()->where('customer_id', $customer->user_id)->exists()) {
            return back()->with('error', 'Cannot delete customer with existing bookings.');
        }

        $customer->delete();

        return back()->with('success', 'Customer deleted.');
    }

    public function bookings(Request $request, CustomerProfile $customer): Response
    {
        Gate::authorize('bookings.view');

        $search = trim((string) $request->string('search'));
        $status = trim((string) $request->string('status'));
        $bookingType = trim((string) $request->string('booking_type'));

        $bookings = Booking::query()
            ->where('customer_id', $customer->user_id)
            ->when($search !== '', fn ($q) => $q->where(function ($sub) use ($search): void {
                $sub->where('booking_number', 'like', "%{$search}%")
                    ->orWhereHas('customer', fn ($c) => $c->where('phone', 'like', "%{$search}%")->orWhere('name', 'like', "%{$search}%")
                    );
            }))
            ->when($status !== '', fn ($q) => $q->where('status', $status))
            ->when($bookingType !== '', fn ($q) => $q->where('booking_type', $bookingType))
            ->latest('id')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (Booking $booking): array => [
                'id' => $booking->id,
                'booking_number' => $booking->booking_number,
                'status' => $booking->status->value,
                'booking_type' => $booking->booking_type->value,
                'zone_name' => $booking->zone?->name,
                'customer_name' => $booking->customer?->name,
                'customer_phone' => $booking->customer?->phone,
                'total_amount' => (float) $booking->total_amount,
                'currency' => $booking->currency,
                'created_at' => $booking->created_at?->toDateTimeString(),
                'created_at_formatted' => format_date($booking->created_at),
                'scheduled_start_at' => $booking->scheduled_start_at?->toDateTimeString(),
            ]);

        return Inertia::render('admin/customers/bookings/index', [
            'customer' => [
                'id' => $customer->id,
                'display_name' => $customer->display_name ?? $customer->user->name ?? 'Customer',
            ],
            'bookings' => $bookings,
            'filters' => [
                'search' => $search,
                'status' => $status,
                'booking_type' => $bookingType,
            ],
        ]);
    }

    public function servicePacks(Request $request, CustomerProfile $customer): Response
    {
        Gate::authorize('customers.view');

        $search = trim((string) $request->string('search'));
        $status = trim((string) $request->string('status'));

        $packs = DB::table('customer_packs')
            ->join('service_packs', 'service_packs.id', '=', 'customer_packs.service_pack_id')
            ->select([
                'customer_packs.id',
                'customer_packs.remaining_visits',
                'customer_packs.expires_at',
                'customer_packs.status',
                'customer_packs.created_at',
                'service_packs.name',
                'service_packs.visit_count',
                'service_packs.duration_minutes',
                'service_packs.price',
            ])
            ->where('customer_packs.customer_id', $customer->user_id)
            ->when($search !== '', fn ($q) => $q->where('service_packs.name', 'like', "%{$search}%"))
            ->when($status !== '', fn ($q) => $q->where('customer_packs.status', $status))
            ->latest('customer_packs.id')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (\stdClass $pack): array => [
                'id' => (int) $pack->id,
                'pack_name' => (string) $pack->name,
                'visit_count' => (int) $pack->visit_count,
                'remaining_visits' => (int) $pack->remaining_visits,
                'used_visits' => max(0, (int) $pack->visit_count - (int) $pack->remaining_visits),
                'duration_minutes' => (int) $pack->duration_minutes,
                'price' => (float) $pack->price,
                'status' => (string) $pack->status,
                'expires_at_formatted' => format_date($pack->expires_at),
                'created_at_formatted' => format_date($pack->created_at),
            ]);

        return Inertia::render('admin/customers/servicepacks/index', [
            'customer' => [
                'id' => $customer->id,
                'display_name' => $customer->display_name ?? $customer->user->name ?? 'Customer',
            ],
            'packs' => $packs,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }
}
