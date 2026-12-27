<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Actions\CancelBookingAction;
use App\Domain\Booking\Actions\CreateBookingAction;
use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Enums\BookingStatus;
use App\Http\Requests\Api\V1\CancelBookingRequest;
use App\Http\Requests\Api\V1\CreateBookingRequest;
use App\Http\Resources\Api\V1\BookingResource;
use App\Jobs\SendTemplatedNotificationJob;
use App\Models\User;
use App\Settings\AppearanceSettings;
use App\Settings\BookingSettings;
use App\Settings\GeneralSettings;
use App\Settings\PricingSettings;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\CarbonImmutable;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;

#[Group('Customer - Bookings')]
class BookingController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        /** @var User $customer */
        $customer = $request->user();
        $validated = $request->validate([
            'status' => ['sometimes', 'in:upcoming,past,active,pending,searching,assigned,accepted,arriving,arrived,in_progress,completed,cancelled,failed,disputed'],
            'from' => ['sometimes', 'date_format:Y-m-d'],
            'to' => ['sometimes', 'date_format:Y-m-d'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ]);

        $bookings = Booking::query()
            ->where('customer_id', $customer->id)
            ->when(isset($validated['status']), function ($query) use ($validated): void {
                $status = $validated['status'];
                match ($status) {
                    'upcoming' => $query->whereIn('status', ['pending', 'searching', 'assigned', 'accepted', 'arriving', 'arrived', 'in_progress']),
                    'active' => $query->whereIn('status', ['assigned', 'accepted', 'arriving', 'arrived', 'in_progress']),
                    'past' => $query->whereIn('status', ['completed', 'cancelled', 'failed', 'disputed']),
                    default => $query->where('status', $status),
                };
            })
            ->when(isset($validated['from']), fn ($query) => $query->whereDate('scheduled_start_at', '>=', $validated['from']))
            ->when(isset($validated['to']), fn ($query) => $query->whereDate('scheduled_start_at', '<=', $validated['to']))
            ->with(['items', 'activeAssignment.worker.user'])
            ->latest('id')
            ->paginate((int) ($validated['per_page'] ?? 15));

        /** @var Collection<int, Booking> $items */
        $items = $bookings->getCollection();

        return $this->success(
            BookingResource::collection($items),
            [
                'current_page' => $bookings->currentPage(),
                'last_page' => $bookings->lastPage(),
                'per_page' => $bookings->perPage(),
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
            customerPackId: isset($validated['customer_pack_id']) ? (int) $validated['customer_pack_id'] : null,
            preferredWorkerId: isset($validated['preferred_worker_id']) ? (int) $validated['preferred_worker_id'] : null,
        );

        return $this->success(BookingResource::make($booking), status: 201);
    }

    public function show(Booking $booking): JsonResponse
    {
        Gate::authorize('view', $booking);

        $booking->load(['items', 'statusHistory', 'activeAssignment.worker.user']);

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

    /**
     * Download the PDF invoice for a customer's booking.
     */
    public function invoice(Request $request, Booking $booking): Response
    {
        Gate::authorize('view', $booking);

        $booking->load(['customer', 'items']);
        $general = app(GeneralSettings::class);
        $pricing = app(PricingSettings::class);
        $appearance = app(AppearanceSettings::class);

        $logoDataUri = null;
        if (filled($general->light_logo) && Storage::disk('public')->exists($general->light_logo)) {
            $mime = Storage::disk('public')->mimeType($general->light_logo) ?: 'image/png';
            $logoDataUri = 'data:'.$mime.';base64,'.base64_encode(Storage::disk('public')->get($general->light_logo));
        }

        return Pdf::loadView('invoices.booking', [
            'booking' => $booking,
            'platformName' => $general->platform_name,
            'supportEmail' => $general->support_email,
            'supportPhone' => $general->support_phone,
            'taxLabel' => $pricing->tax_label,
            'primaryColor' => $appearance->primary_color ?: '#14532d',
            'logoDataUri' => $logoDataUri,
        ])->download("invoice-{$booking->booking_number}.pdf");
    }

    /**
     * Email the invoice PDF to the customer's account email.
     */
    public function invoiceEmail(Request $request, Booking $booking): JsonResponse
    {
        Gate::authorize('view', $booking);

        $booking->load(['customer']);

        $customer = $booking->customer;
        if (blank($customer->email)) {
            return $this->error('Account has no email address.', status: 422);
        }

        $general = app(GeneralSettings::class);
        $pricing = app(PricingSettings::class);
        $appearance = app(AppearanceSettings::class);

        $logoDataUri = null;
        if (filled($general->light_logo) && Storage::disk('public')->exists($general->light_logo)) {
            $mime = Storage::disk('public')->mimeType($general->light_logo) ?: 'image/png';
            $logoDataUri = 'data:'.$mime.';base64,'.base64_encode(Storage::disk('public')->get($general->light_logo));
        }

        $pdf = Pdf::loadView('invoices.booking', [
            'booking' => $booking,
            'platformName' => $general->platform_name,
            'supportEmail' => $general->support_email,
            'supportPhone' => $general->support_phone,
            'taxLabel' => $pricing->tax_label,
            'primaryColor' => $appearance->primary_color ?: '#14532d',
            'logoDataUri' => $logoDataUri,
        ]);

        Mail::send(
            [],
            [],
            function ($message) use ($customer, $pdf, $booking, $general) {
                $message->to($customer->email)
                    ->subject(sprintf('%s - Invoice %s', $general->platform_name ?? 'Maidora', $booking->booking_number))
                    ->attachData($pdf->output(), "invoice-{$booking->booking_number}.pdf", [
                        'mime' => 'application/pdf',
                    ]);
            }
        );

        return $this->success([
            'sent_to' => $customer->email,
        ]);
    }

    /**
     * Generate a shareable public link for a live booking.
     */
    public function share(Request $request, Booking $booking): JsonResponse
    {
        Gate::authorize('view', $booking);

        $url = config('app.url').'/bookings/'.$booking->id;

        return $this->success([
            'url' => $url,
            'expires_at' => now()->addHours(24)->toIso8601String(),
            'message' => 'Share this link with anyone to track the live visit.',
        ], status: 201);
    }

    /**
     * Reschedule a customer's booking to a new start time.
     */
    public function reschedule(Request $request, Booking $booking): JsonResponse
    {
        Gate::authorize('update', $booking);

        if (! in_array($booking->status, [BookingStatus::Pending, BookingStatus::Searching, BookingStatus::Assigned, BookingStatus::Accepted], true)) {
            return $this->error('This booking cannot be rescheduled in its current state.', 422);
        }

        $validated = $request->validate([
            'scheduled_start_at' => ['required', 'date', 'after:now'],
        ]);

        $cutoffMinutes = app(BookingSettings::class)->reschedule_cutoff_minutes;
        if ($booking->scheduled_start_at !== null && now()->addMinutes($cutoffMinutes)->gt($booking->scheduled_start_at)) {
            return $this->error('Reschedule cutoff window has passed.', 422);
        }

        $newStart = CarbonImmutable::parse((string) $validated['scheduled_start_at']);
        $booking->update([
            'scheduled_start_at' => $newStart,
            'scheduled_end_at' => $newStart->addMinutes($booking->duration_minutes),
        ]);

        if ($booking->customer_id) {
            $booking->loadMissing(['customer', 'items']);
            SendTemplatedNotificationJob::dispatch(
                userId: $booking->customer_id,
                templateKey: 'booking.rescheduled',
                data: [
                    'customer_name' => $booking->customer->name ?? 'Customer',
                    'booking_number' => $booking->booking_number,
                    'service_name' => $booking->items->first()->name_snapshot ?? 'Service',
                    'scheduled_at' => $newStart->format('M d, Y H:i'),
                ],
            );
        }

        return $this->success(BookingResource::make($booking->fresh(['items', 'statusHistory'])));
    }

    public function extendOptions(Request $request, Booking $booking): JsonResponse
    {
        if ($booking->customer_id !== $request->user()->id) {
            abort(403);
        }

        $booking->loadMissing(['zone.operatingHours', 'activeAssignment.worker']);

        $timezone = $booking->zone?->timezone ?: config('app.timezone', 'UTC');
        $endLocal = ($booking->scheduled_end_at ?? now())->copy()->setTimezone($timezone);
        $worker = $booking->activeAssignment?->worker;

        $lunchStart = $worker?->lunch_start ?: '13:00';
        $lunchEnd = $worker?->lunch_end ?: '14:00';

        $schedule = $booking->zone?->operatingHours->firstWhere('weekday', $endLocal->dayOfWeekIso);
        $closesAt = ($schedule !== null && ! $schedule->is_closed)
            ? Carbon::parse($endLocal->toDateString().' '.$schedule->closes_at, $timezone)
            : null;

        $nextBookingStart = $worker !== null
            ? Booking::query()
                ->where('id', '!=', $booking->id)
                ->whereHas('activeAssignment', fn ($q) => $q->where('worker_id', $worker->id))
                ->whereNotIn('status', [
                    BookingStatus::Cancelled,
                    BookingStatus::Failed,
                    BookingStatus::Completed,
                ])
                ->where('scheduled_start_at', '>=', $booking->scheduled_end_at ?? now())
                ->orderBy('scheduled_start_at')
                ->value('scheduled_start_at')
            : null;

        $hasActivePack = DB::table('customer_packs')
            ->where('customer_id', $request->user()->id)
            ->where('status', 'active')
            ->where('remaining_visits', '>', 0)
            ->where(function ($q): void {
                $q->whereNull('expires_at')->orWhere('expires_at', '>', now());
            })
            ->exists();

        $hourlyRate = (float) (app(PricingSettings::class)->base_hourly_rate ?: 199);
        $currency = app(GeneralSettings::class)->default_currency ?: 'INR';

        $options = array_map(function (int $minutes) use ($hourlyRate, $currency, $endLocal, $lunchStart, $lunchEnd, $closesAt, $nextBookingStart, $hasActivePack): array {
            $extendedEnd = $endLocal->copy()->addMinutes($minutes);
            $extendedEndTime = $extendedEnd->format('H:i');

            $hitsLunch = $endLocal->format('H:i') < $lunchEnd && $extendedEndTime > $lunchStart;
            $hitsClosing = $closesAt !== null && $extendedEnd->greaterThan($closesAt);
            $hitsNextBooking = $nextBookingStart !== null && $extendedEnd->greaterThan(Carbon::parse($nextBookingStart)->setTimezone($endLocal->timezone));

            $unavailableReason = $hitsNextBooking
                ? 'next_booking'
                : ($hitsLunch ? 'lunch_break' : ($hitsClosing ? 'closing_time' : null));
            $available = $unavailableReason === null;

            return [
                'minutes' => $minutes,
                'extra_minutes' => $minutes,
                'price' => $hasActivePack ? 0.0 : round(($minutes / 60) * $hourlyRate, 2),
                'currency' => $currency,
                'available' => $available,
                'unavailable_reason' => $unavailableReason,
                'covered_by_pack' => $hasActivePack,
            ];
        }, [30, 60]);

        return $this->success(['options' => $options]);
    }

    public function finishEarly(Request $request, Booking $booking): JsonResponse
    {
        if ($booking->customer_id !== $request->user()->id) {
            abort(403);
        }

        return $this->success([
            'booking_id' => $booking->id,
            'checkout_otp' => $booking->checkout_otp,
            'status' => $booking->status->value,
        ]);
    }

    public function alternative(Request $request, Booking $booking, TransitionBookingStatusAction $transitionBookingStatus): JsonResponse
    {
        if ($booking->customer_id !== $request->user()->id) {
            abort(403);
        }

        if (! in_array($booking->status, [BookingStatus::Pending, BookingStatus::Searching], true)) {
            return $this->error('Alternatives can only be requested for pending or searching bookings.', status: 422);
        }

        $validated = $request->validate([
            'action' => ['nullable', 'string', 'in:accept,cancel'],
            'preferred_worker_id' => ['nullable', 'integer', 'exists:worker_profiles,id'],
            'scheduled_start_at' => ['nullable', 'date', 'after:now'],
        ]);

        if (($validated['action'] ?? null) === 'cancel') {
            $booking = $transitionBookingStatus->execute(
                booking: $booking,
                toStatus: BookingStatus::Cancelled,
                actorType: 'customer',
                actorId: $request->user()->id,
                reasonCode: 'alternative_cancelled',
            );

            return $this->success([
                'booking_id' => $booking->id,
                'status' => $booking->status->value,
            ]);
        }

        $preferredWorkerId = array_key_exists('preferred_worker_id', $validated)
            ? $validated['preferred_worker_id']
            : $booking->preferred_worker_id;

        $booking = DB::transaction(function () use ($booking, $validated, $preferredWorkerId, $transitionBookingStatus, $request): Booking {
            $updates = ['preferred_worker_id' => $preferredWorkerId];

            if (isset($validated['scheduled_start_at'])) {
                $start = Carbon::parse($validated['scheduled_start_at'])->utc();
                $duration = $booking->scheduled_start_at && $booking->scheduled_end_at
                    ? $booking->scheduled_start_at->diffInMinutes($booking->scheduled_end_at)
                    : 60;
                $updates['scheduled_start_at'] = $start;
                $updates['scheduled_end_at'] = $start->copy()->addMinutes($duration);
            }

            $booking->update($updates);

            if ($booking->status === BookingStatus::Pending) {
                $booking = $transitionBookingStatus->execute(
                    booking: $booking,
                    toStatus: BookingStatus::Searching,
                    actorType: 'customer',
                    actorId: $request->user()->id,
                    reasonCode: 'alternative_requested',
                    metadata: ['preferred_worker_id' => $preferredWorkerId],
                );
            }

            return $booking->fresh();
        });

        return $this->success([
            'booking_id' => $booking->id,
            'status' => $booking->status->value,
            'preferred_worker_id' => $booking->preferred_worker_id,
            'scheduled_start_at' => $booking->scheduled_start_at?->toIso8601String(),
            'scheduled_end_at' => $booking->scheduled_end_at?->toIso8601String(),
        ]);
    }

    public function coming(Request $request, Booking $booking): JsonResponse
    {
        if ($booking->customer_id !== $request->user()->id) {
            abort(403);
        }

        if (! in_array($booking->status, [BookingStatus::Assigned, BookingStatus::Accepted, BookingStatus::Arriving, BookingStatus::Arrived], true)) {
            return $this->error('This booking cannot be acknowledged in its current state.', status: 422);
        }

        $validated = $request->validate([
            'message' => ['nullable', 'string', 'max:200'],
        ]);

        $acknowledgedAt = now();
        $booking->update(['customer_coming_acknowledged_at' => $acknowledgedAt]);

        return $this->success([
            'booking_id' => $booking->id,
            'acknowledged_at' => $acknowledgedAt->toIso8601String(),
            'message' => $validated['message'] ?? null,
        ]);
    }
}
