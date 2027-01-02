<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Booking\Models\Booking;
use App\Domain\Customer\Actions\CreateAddressAction;
use App\Domain\Customer\Actions\UpdateAddressAction;
use App\Domain\Customer\Actions\UpdateCustomerAction;
use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Payment\Actions\CreditCustomerWalletAction;
use App\Domain\Payment\Models\Payment;
use App\Domain\Support\Models\CustomerReview;
use App\Enums\PaymentStatus;
use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use App\Queries\CustomerBookingListQuery;
use App\Queries\CustomerListQuery;
use App\Queries\CustomerPackListQuery;
use App\Settings\PricingSettings;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminCustomerController extends Controller
{
    public function index(Request $request, CustomerListQuery $query): Response
    {
        Gate::authorize('customers.view');

        return Inertia::render('admin/customers/index', [
            'customers' => $query->paginate($request),
            'filters' => $query->filters($request, ['search', 'status']),
        ]);
    }

    public function show(CustomerProfile $customer): Response
    {
        Gate::authorize('customers.view');

        $customer->load([
            'user.addresses.zone:id,name,code',
        ]);

        $user = $customer->user;

        $reviews = CustomerReview::query()
            ->where('customer_id', $customer->user_id)
            ->with(['worker:id,display_name', 'booking:id,booking_number'])
            ->latest('id')
            ->limit(20)
            ->get();

        $ratingCount = CustomerReview::query()
            ->where('customer_id', $customer->user_id)
            ->count();

        $ratingAverage = $ratingCount > 0
            ? round((float) CustomerReview::query()->where('customer_id', $customer->user_id)->avg('rating'), 1)
            : 0.0;

        $bookingsCount = Booking::query()
            ->where('customer_id', $customer->user_id)
            ->count();

        $servicePacksCount = DB::table('customer_packs')
            ->where('customer_id', $customer->user_id)
            ->count();

        $favoriteWorkerIds = DB::table('customer_favorite_workers')
            ->where('customer_id', $customer->user_id)
            ->orderByDesc('id')
            ->pluck('worker_id')
            ->map(fn ($id): int => (int) $id)
            ->all();

        $favoriteReviewsByWorker = $favoriteWorkerIds !== []
            ? CustomerReview::query()
                ->where('customer_id', $customer->user_id)
                ->whereIn('worker_profile_id', $favoriteWorkerIds)
                ->with(['booking:id,booking_number'])
                ->latest('id')
                ->get()
                ->groupBy('worker_profile_id')
            : collect();

        $favoriteWorkers = $favoriteWorkerIds !== []
            ? \App\Domain\Worker\Models\WorkerProfile::query()
                ->with(['user:id', 'user.media'])
                ->whereIn('id', $favoriteWorkerIds)
                ->get(['id', 'user_id', 'worker_code', 'display_name', 'rating_average', 'availability_status'])
                ->map(fn ($w): array => [
                    'id' => (int) $w->id,
                    'worker_code' => (string) $w->worker_code,
                    'display_name' => (string) $w->display_name,
                    'avatar' => $w->user?->avatar,
                    'rating_average' => (float) ($w->rating_average ?? 0),
                    'status' => (string) ($w->availability_status?->value ?? $w->availability_status ?? ''),
                    'reviews' => ($favoriteReviewsByWorker->get($w->id) ?? collect())
                        ->take(10)
                        ->map(fn (CustomerReview $r): array => [
                            'id' => $r->id,
                            'rating' => $r->rating,
                            'comment' => $r->comment,
                            'tags' => $r->tags ?? [],
                            'worker_name' => (string) $w->display_name,
                            'booking_number' => $r->booking?->booking_number,
                            'created_at' => format_date($r->created_at),
                        ])
                        ->values()
                        ->all(),
                ])
                ->values()
                ->all()
            : [];

        return Inertia::render('admin/customers/show', [
            'customer' => [
                'id' => $customer->id,
                'user_id' => $customer->user_id,
                'display_name' => $customer->display_name ?? $user->name ?? 'Customer',
                'phone' => demo_mask_phone($user?->phone),
                'email' => demo_mask_email($user?->email),
                'avatar' => $user?->avatar,
                'status' => $user?->status->value ?? UserStatus::Active->value,
                'rating_average' => $ratingAverage,
                'rating_count' => $ratingCount,
                'bookings_count' => $bookingsCount,
                'service_packs_count' => $servicePacksCount,
                'favorite_workers' => $favoriteWorkers,
                'created_at' => format_date($customer->created_at),
                'reviews' => $reviews->map(fn (CustomerReview $review): array => [
                    'id' => $review->id,
                    'rating' => $review->rating,
                    'comment' => $review->comment,
                    'tags' => $review->tags ?? [],
                    'worker_name' => $review->worker->display_name ?? 'Worker',
                    'booking_number' => $review->booking->booking_number,
                    'created_at' => format_date($review->created_at),
                ])->values()->all(),
                'addresses' => $user?->addresses->map(fn (UserAddress $addr): array => [
                    'id' => $addr->id,
                    'label' => $addr->label,
                    'address_text' => $addr->address_text,
                    'latitude' => (float) $addr->latitude,
                    'longitude' => (float) $addr->longitude,
                    'zone_name' => $addr->zone?->name,
                    'instructions' => $addr->instructions,
                    'home_preferences' => $addr->home_preferences,
                    'home_profile' => $addr->home_profile,
                    'is_default' => $addr->is_default,
                ])->values()->all() ?? [],
            ],
        ]);
    }

    public function edit(Request $request, CustomerProfile $customer): Response
    {
        Gate::authorize('customers.manage');

        $customer->load('user');
        $user = $customer->user;

        $addresses = $user
            ? $user->addresses()
                ->with('zone:id,name,code')
                ->orderByDesc('is_default')
                ->latest('id')
                ->get()
            : collect();

        $tab = $request->string('tab')->toString();
        if (! in_array($tab, ['profile', 'addresses'], true)) {
            $tab = 'profile';
        }

        return Inertia::render('admin/customers/edit', [
            'customer' => [
                'id' => $customer->id,
                'user_id' => $customer->user_id,
                'display_name' => $customer->display_name ?? $user->name ?? 'Customer',
                'phone' => $user->phone ?? '',
                'email' => $user->email ?? '',
                'avatar' => $user->avatar,
                'status' => $user->status->value ?? UserStatus::Active->value,
                'addresses' => $addresses->map(fn (UserAddress $address): array => [
                    'id' => $address->id,
                    'label' => $address->label,
                    'address_text' => $address->address_text,
                    'latitude' => (float) $address->latitude,
                    'longitude' => (float) $address->longitude,
                    'zone_name' => $address->zone?->name,
                    'instructions' => $address->instructions,
                    'home_profile' => $address->home_profile,
                    'home_preferences' => $address->home_preferences,
                    'is_default' => $address->is_default,
                ])->values()->all(),
            ],
            'tab' => $tab,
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

        return back()->with('success', __('messages.customer.status_updated'));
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
            'avatar' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ]);

        $action->execute($customer, $validated);

        return back()->with('success', __('messages.customer.updated'));
    }

    public function storeAddress(
        Request $request,
        CustomerProfile $customer,
        CreateAddressAction $action,
    ): RedirectResponse {
        Gate::authorize('customers.manage');

        $user = $customer->user;
        abort_if($user === null, 404);

        $validated = $request->validate([
            'label' => ['required', 'string', 'max:64'],
            'address_text' => ['required', 'string', 'max:500'],
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
            'instructions' => ['nullable', 'string', 'max:500'],
            'home_profile' => ['nullable', 'array'],
            'home_profile.home_size' => ['nullable', 'string', 'max:32'],
            'home_profile.rooms' => ['nullable', 'integer', 'min:0', 'max:50'],
            'home_profile.people' => ['nullable', 'integer', 'min:0', 'max:50'],
            'home_profile.bathrooms' => ['nullable', 'integer', 'min:0', 'max:50'],
            'home_profile.balconies' => ['nullable', 'integer', 'min:0', 'max:50'],
            'home_profile.pets' => ['nullable', 'boolean'],
            'home_profile.notes' => ['nullable', 'string', 'max:500'],
            'home_preferences' => ['nullable', 'array'],
            'home_preferences.*' => ['boolean'],
            'is_default' => ['sometimes', 'boolean'],
        ]);

        $action->execute($user, $validated);

        return back()->with('success', __('messages.customer.address_added'));
    }

    public function updateAddress(
        Request $request,
        CustomerProfile $customer,
        UserAddress $address,
        UpdateAddressAction $action,
    ): RedirectResponse {
        Gate::authorize('customers.manage');

        abort_unless($address->user_id === $customer->user_id, 404);

        $validated = $request->validate([
            'label' => ['required', 'string', 'max:64'],
            'address_text' => ['required', 'string', 'max:500'],
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
            'instructions' => ['nullable', 'string', 'max:500'],
            'home_profile' => ['nullable', 'array'],
            'home_profile.home_size' => ['nullable', 'string', 'max:32'],
            'home_profile.rooms' => ['nullable', 'integer', 'min:0', 'max:50'],
            'home_profile.people' => ['nullable', 'integer', 'min:0', 'max:50'],
            'home_profile.bathrooms' => ['nullable', 'integer', 'min:0', 'max:50'],
            'home_profile.balconies' => ['nullable', 'integer', 'min:0', 'max:50'],
            'home_profile.pets' => ['nullable', 'boolean'],
            'home_profile.notes' => ['nullable', 'string', 'max:500'],
            'home_preferences' => ['nullable', 'array'],
            'home_preferences.*' => ['boolean'],
            'is_default' => ['sometimes', 'boolean'],
        ]);

        $action->execute($address, $validated);

        return back()->with('success', __('messages.customer.address_updated'));
    }

    public function destroy(CustomerProfile $customer): RedirectResponse
    {
        Gate::authorize('customers.manage');

        if (Booking::query()->where('customer_id', $customer->user_id)->exists()) {
            return back()->with('error', __('messages.customer.cannot_delete_with_bookings'));
        }

        $customer->delete();

        return back()->with('success', __('messages.customer.deleted'));
    }

    public function bookings(Request $request, CustomerProfile $customer): Response
    {
        Gate::authorize('bookings.view');

        $query = new CustomerBookingListQuery($customer->user_id);
        $baseQuery = Booking::query()->where('customer_id', $customer->user_id);

        return Inertia::render('admin/customers/bookings/index', [
            'customer' => [
                'id' => $customer->id,
                'display_name' => $customer->display_name ?? $customer->user->name ?? 'Customer',
            ],
            'stats' => [
                'total' => (clone $baseQuery)->count(),
                'completed' => (clone $baseQuery)->where('status', 'completed')->count(),
                'cancelled' => (clone $baseQuery)->where('status', 'like', 'cancelled%')->count(),
            ],
            'bookings' => Inertia::defer(fn () => $query->paginate($request)),
            'filters' => $query->filters($request, ['search', 'status', 'booking_type']),
        ]);
    }

    public function servicePacks(Request $request, CustomerProfile $customer): Response
    {
        Gate::authorize('customers.view');

        $query = new CustomerPackListQuery($customer->user_id);

        return Inertia::render('admin/customers/servicepacks/index', [
            'customer' => [
                'id' => $customer->id,
                'display_name' => $customer->display_name ?? $customer->user->name ?? 'Customer',
            ],
            'packs' => $query->paginate($request),
            'filters' => $query->filters($request, ['search', 'status']),
        ]);
    }

    public function cancelServicePack(
        Request $request,
        CustomerProfile $customer,
        int $customerPack,
        CreditCustomerWalletAction $creditWallet,
    ): RedirectResponse {
        Gate::authorize('customers.manage');

        $refundedAmount = DB::transaction(function () use ($request, $customer, $customerPack, $creditWallet): ?float {
            $pack = DB::table('customer_packs')
                ->join('service_packs', 'service_packs.id', '=', 'customer_packs.service_pack_id')
                ->where('customer_packs.id', $customerPack)
                ->where('customer_packs.customer_id', $customer->user_id)
                ->whereIn('customer_packs.status', ['active', 'pending_payment'])
                ->lockForUpdate()
                ->first([
                    'customer_packs.id',
                    'customer_packs.status',
                    'customer_packs.remaining_visits',
                    'customer_packs.expires_at',
                    'service_packs.name as pack_name',
                    'service_packs.visit_count',
                ]);

            if ($pack === null) {
                return -1.0;
            }

            $isNotExpired = $pack->expires_at === null || now()->lessThanOrEqualTo($pack->expires_at);
            $isUnusedPaidPack = $pack->status === 'active'
                && $isNotExpired
                && (int) $pack->remaining_visits >= (int) $pack->visit_count;

            DB::table('customer_packs')
                ->where('id', $customerPack)
                ->update([
                    'status' => 'cancelled',
                    'remaining_visits' => 0,
                    'updated_at' => now(),
                ]);

            if (! $isUnusedPaidPack) {
                return null;
            }

            $paidPayment = Payment::query()
                ->where('customer_id', $customer->user_id)
                ->where('status', PaymentStatus::Paid)
                ->where('metadata->customer_pack_id', $customerPack)
                ->latest('id')
                ->first();

            if ($paidPayment === null || (float) $paidPayment->amount <= 0) {
                return null;
            }

            $refundFee = (float) app(PricingSettings::class)->pack_refund_fee_amount;
            $netRefund = max(0.0, round((float) $paidPayment->amount - $refundFee, 2));

            if ($netRefund <= 0) {
                return null;
            }

            $creditWallet->execute(
                customer: $customer->user,
                amount: $netRefund,
                sourceType: 'service_pack_refund',
                sourceId: $customerPack,
                description: "Refund for unused service pack: {$pack->pack_name}",
                idempotencyKey: "pack-cancel-refund-{$customerPack}",
                actor: $request->user(),
                currency: $paidPayment->currency,
            );

            return $netRefund;
        });

        if ($refundedAmount === -1.0) {
            return back()->with('error', __('messages.customer.pack_cannot_cancel'));
        }

        if ($refundedAmount !== null && $refundedAmount > 0) {
            return back()->with('success', __('messages.customer.pack_cancelled_refunded', ['amount' => number_format($refundedAmount, 2)]));
        }

        return back()->with('success', __('messages.customer.pack_cancelled'));
    }

    public function destroyServicePack(CustomerProfile $customer, int $customerPack): RedirectResponse
    {
        Gate::authorize('customers.manage');

        $deleted = DB::table('customer_packs')
            ->where('id', $customerPack)
            ->where('customer_id', $customer->user_id)
            ->delete();

        if (! $deleted) {
            return back()->with('error', __('messages.customer.pack_not_found'));
        }

        return back()->with('success', __('messages.customer.pack_deleted'));
    }
}
