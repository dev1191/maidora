<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Actions\CancelBookingAction;
use App\Domain\Booking\Actions\CreateBookingAction;
use App\Domain\Booking\Models\Booking;
use App\Http\Requests\Api\V1\CancelBookingRequest;
use App\Http\Requests\Api\V1\CreateBookingRequest;
use App\Http\Resources\Api\V1\BookingResource;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class BookingController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        /** @var User $customer */
        $customer = $request->user();

        $bookings = Booking::query()
            ->where('customer_id', $customer->id)
            ->with('items')
            ->latest('id')
            ->paginate(15);

        /** @var Collection<int, Booking> $items */
        $items = $bookings->getCollection();

        return $this->success(
            BookingResource::collection($items),
            [
                'current_page' => $bookings->currentPage(),
                'last_page' => $bookings->lastPage(),
                'total' => $bookings->total(),
            ],
        );
    }

    public function store(CreateBookingRequest $request, CreateBookingAction $action): JsonResponse
    {
        /** @var User $customer */
        $customer = $request->user();
        $validated = $request->validated();

        $booking = $action->execute(
            customer: $customer,
            quoteId: (string) $validated['quote_id'],
            addressId: isset($validated['address_id']) ? (int) $validated['address_id'] : null,
            scheduledStartAt: $validated['scheduled_start_at'] ?? null,
            idempotencyKey: $validated['idempotency_key'] ?? null,
        );

        return $this->success(BookingResource::make($booking), status: 201);
    }

    public function show(Booking $booking): JsonResponse
    {
        Gate::authorize('view', $booking);

        $booking->load(['items', 'statusHistory']);

        return $this->success(BookingResource::make($booking));
    }

    public function cancel(
        CancelBookingRequest $request,
        Booking $booking,
        CancelBookingAction $action,
    ): JsonResponse {
        Gate::authorize('cancel', $booking);

        /** @var User $customer */
        $customer = $request->user();
        $validated = $request->validated();

        $cancelled = $action->execute(
            booking: $booking,
            actor: $customer,
            actorType: 'customer',
            reasonCode: (string) $validated['reason_code'],
            note: $validated['note'] ?? null,
        );

        $cancelled->load(['items', 'statusHistory']);

        return $this->success(BookingResource::make($cancelled));
    }
}
