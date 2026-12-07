<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Booking\Actions\CancelBookingAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingItem;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Domain\Zone\Models\ServiceZone;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Settings\AppearanceSettings;
use App\Settings\GeneralSettings;
use App\Settings\PricingSettings;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AdminBookingController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('bookings.view');

        $search = trim((string) $request->string('search'));
        $status = trim((string) $request->string('status'));
        $type = trim((string) $request->string('booking_type'));
        $zoneId = $request->integer('zone_id');

        $bookings = Booking::query()
            ->with(['customer:id,name,phone', 'zone:id,name,code'])
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($sub) use ($search): void {
                    $sub->where('booking_number', 'like', "%{$search}%")
                        ->orWhereHas('customer', fn ($c) => $c->where('phone', 'like', "%{$search}%")->orWhere('name', 'like', "%{$search}%"));
                });
            })
            ->when($status !== '', fn ($q) => $q->where('status', $status))
            ->when($type !== '', fn ($q) => $q->where('booking_type', $type))
            ->when($zoneId > 0, fn ($q) => $q->where('zone_id', $zoneId))
            ->latest('id')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (Booking $booking): array => [
                'id' => $booking->id,
                'booking_number' => $booking->booking_number,
                'customer_name' => $booking->customer->name ?? $booking->customer->phone ?? 'Customer',
                'customer_phone' => $booking->customer?->phone,
                'zone_name' => $booking->zone?->name,
                'booking_type' => $booking->booking_type->value,
                'status' => $booking->status->value,
                'payment_status' => $booking->payment_status->value,
                'total_amount' => (float) $booking->total_amount,
                'currency' => $booking->currency,
                'scheduled_start_at' => $booking->scheduled_start_at?->toIso8601String(),
                'created_at' => $booking->created_at?->toDateTimeString(),
            ]);

        return Inertia::render('admin/bookings/index', [
            'bookings' => $bookings,
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'filters' => [
                'search' => $search,
                'status' => $status,
                'booking_type' => $type,
                'zone_id' => $zoneId > 0 ? (string) $zoneId : '',
            ],
        ]);
    }

    public function scheduled(Request $request): Response
    {
        Gate::authorize('bookings.view');

        $search = trim((string) $request->string('search'));
        $status = trim((string) $request->string('status'));
        $zoneId = $request->integer('zone_id');

        $baseQuery = Booking::query()->where('booking_type', 'scheduled');

        $stats = [
            'total' => (clone $baseQuery)->count(),
            'today' => (clone $baseQuery)->whereDate('scheduled_start_at', today())->count(),
            'confirmed' => (clone $baseQuery)->whereIn('status', ['confirmed', 'assigned', 'accepted'])->count(),
            'unassigned' => (clone $baseQuery)->whereDoesntHave('assignments')->whereNotIn('status', ['cancelled', 'completed'])->count(),
        ];

        $bookings = (clone $baseQuery)
            ->with(['customer:id,name,phone', 'zone:id,name,code'])
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($sub) use ($search): void {
                    $sub->where('booking_number', 'like', "%{$search}%")
                        ->orWhereHas('customer', fn ($c) => $c->where('phone', 'like', "%{$search}%")->orWhere('name', 'like', "%{$search}%"));
                });
            })
            ->when($status !== '', fn ($q) => $q->where('status', $status))
            ->when($zoneId > 0, fn ($q) => $q->where('zone_id', $zoneId))
            ->orderBy('scheduled_start_at')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (Booking $booking): array => [
                'id' => $booking->id,
                'booking_number' => $booking->booking_number,
                'customer_name' => $booking->customer?->name,
                'customer_phone' => demo_mask_phone($booking->customer?->phone),
                'zone' => $booking->zone?->name,
                'status' => $booking->status->value,
                'scheduled_for' => $booking->scheduled_start_at?->toDateTimeString(),
                'duration_minutes' => (int) $booking->duration_minutes,
                'total_amount' => (float) $booking->total_amount,
            ]);

        return Inertia::render('admin/bookings/scheduled', [
            'stats' => $stats,
            'bookings' => $bookings,
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'filters' => [
                'search' => $search,
                'status' => $status,
                'zone_id' => $zoneId > 0 ? (string) $zoneId : '',
            ],
        ]);
    }

    public function show(Booking $booking): Response
    {
        Gate::authorize('bookings.view');

        $booking->load([
            'customer:id,name,phone,email',
            'zone:id,name,code,timezone',
            'items',
            'statusHistory',
            'activeAssignment.worker:id,worker_code,display_name,rating_average',
            'execution',
        ]);

        return Inertia::render('admin/bookings/show', [
            'booking' => [
                'id' => $booking->id,
                'booking_number' => $booking->booking_number,
                'booking_type' => $booking->booking_type->value,
                'status' => $booking->status->value,
                'payment_status' => $booking->payment_status->value,
                'duration_minutes' => $booking->duration_minutes,
                'scheduled_start_at' => $booking->scheduled_start_at?->toIso8601String(),
                'scheduled_end_at' => $booking->scheduled_end_at?->toIso8601String(),
                'currency' => $booking->currency,
                'subtotal' => (float) $booking->subtotal,
                'addon_total' => (float) $booking->addon_total,
                'discount_total' => (float) $booking->discount_total,
                'tax_total' => (float) $booking->tax_total,
                'total_amount' => (float) $booking->total_amount,
                'pricing_snapshot' => $booking->pricing_snapshot,
                'address_snapshot' => $booking->address_snapshot,
                'cancellation_reason_code' => $booking->cancellation_reason_code,
                'cancelled_at' => $booking->cancelled_at?->toIso8601String(),
                'customer' => [
                    'id' => $booking->customer?->id,
                    'name' => $booking->customer->name ?? 'Customer',
                    'phone' => $booking->customer?->phone,
                ],
                'zone' => [
                    'name' => $booking->zone?->name,
                    'code' => $booking->zone?->code,
                    'timezone' => $booking->zone?->timezone,
                ],
                'items' => $booking->items->map(fn (BookingItem $item): array => [
                    'id' => $item->id,
                    'item_type' => $item->item_type->value,
                    'name' => $item->name_snapshot,
                    'duration_minutes' => $item->duration_minutes,
                    'quantity' => $item->quantity,
                    'total_price' => (float) $item->total_price,
                ])->values()->all(),
                'status_history' => $booking->statusHistory->map(fn (BookingStatusHistory $entry): array => [
                    'id' => $entry->id,
                    'from_status' => $entry->from_status?->value,
                    'to_status' => $entry->to_status->value,
                    'actor_type' => $entry->actor_type,
                    'actor_id' => $entry->actor_id,
                    'reason_code' => $entry->reason_code,
                    'created_at' => $entry->created_at->toDateTimeString(),
                ])->values()->all(),
                'active_assignment' => $booking->activeAssignment !== null ? [
                    'id' => $booking->activeAssignment->id,
                    'status' => $booking->activeAssignment->status->value,
                    'assignment_type' => $booking->activeAssignment->assignment_type->value,
                    'offer_round' => $booking->activeAssignment->offer_round,
                    'assigned_at' => $booking->activeAssignment->assigned_at?->toIso8601String(),
                    'override_reason' => $booking->activeAssignment->override_reason,
                    'worker' => $booking->activeAssignment->worker !== null ? [
                        'id' => $booking->activeAssignment->worker->id,
                        'worker_code' => $booking->activeAssignment->worker->worker_code,
                        'display_name' => $booking->activeAssignment->worker->display_name,
                        'rating_average' => (float) $booking->activeAssignment->worker->rating_average,
                    ] : null,
                ] : null,
                'execution' => $booking->execution !== null ? [
                    'arrival_at' => $booking->execution->arrival_at?->toIso8601String(),
                    'start_at' => $booking->execution->start_at?->toIso8601String(),
                    'finish_at' => $booking->execution->finish_at?->toIso8601String(),
                    'arrival_verification_method' => $booking->execution->arrival_verification_method,
                ] : null,
                'created_at' => $booking->created_at?->toDateTimeString(),
            ],
        ]);
    }

    public function cancel(
        Request $request,
        Booking $booking,
        CancelBookingAction $action,
    ): RedirectResponse {
        Gate::authorize('bookings.manage');

        $validated = $request->validate([
            'reason_code' => ['required', 'string', 'max:64'],
            'note' => ['nullable', 'string', 'max:500'],
        ]);

        /** @var User $actor */
        $actor = $request->user();

        $action->execute(
            booking: $booking,
            actor: $actor,
            actorType: 'admin',
            reasonCode: (string) $validated['reason_code'],
            note: $validated['note'] ?? null,
        );

        return back()->with('success', 'Booking cancelled.');
    }

    public function invoice(Request $request, Booking $booking): \Illuminate\Http\Response
    {
        abort_unless($request->user()?->can('bookings.view'), 403);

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
}
