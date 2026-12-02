<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Booking\Models\Booking;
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
                'created_at' => $profile->created_at?->toIso8601String(),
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
                'created_at' => $customer->created_at?->toDateString(),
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
            $user->update(['status' => $targetStatus]);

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

    public function update(Request $request, CustomerProfile $customer): RedirectResponse
    {
        Gate::authorize('customers.manage');

        $validated = $request->validate([
            'display_name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:32', Rule::unique('users', 'phone')->ignore($customer->user_id)],
            'email' => ['nullable', 'email', 'max:255', Rule::unique('users', 'email')->ignore($customer->user_id)],
            'status' => ['required', Rule::in([UserStatus::Active->value, UserStatus::Blocked->value])],
        ]);

        DB::transaction(function () use ($customer, $validated): void {
            $customer->update([
                'display_name' => $validated['display_name'],
            ]);

            $user = $customer->user;
            if ($user !== null) {
                $targetStatus = UserStatus::from((string) $validated['status']);
                $user->update([
                    'name' => $validated['display_name'],
                    'phone' => $validated['phone'],
                    'email' => $validated['email'] ?? null,
                    'status' => $targetStatus,
                ]);

                if ($targetStatus === UserStatus::Blocked) {
                    $user->tokens()->delete();
                }
            }
        });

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
}
