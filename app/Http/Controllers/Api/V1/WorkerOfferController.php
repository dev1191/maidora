<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Dispatch\Actions\AcceptWorkerOfferAction;
use App\Domain\Dispatch\Actions\DeclineWorkerOfferAction;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Http\Requests\Api\V1\DeclineOfferRequest;
use App\Models\User;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

#[Group('Worker - Offers')]
class WorkerOfferController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);

        $offers = BookingAssignment::query()
            ->with(['booking.items.service', 'booking.address', 'booking.zone'])
            ->where('worker_id', $worker->id)
            ->where('status', BookingAssignmentStatus::Offered)
            ->where('expires_at', '>', now())
            ->latest('id')
            ->get()
            ->map(function (BookingAssignment $offer): array {
                $booking = $offer->booking;

                return [
                    'id' => $offer->id,
                    'booking_id' => $offer->booking_id,
                    'booking_number' => $booking?->booking_number,
                    'offer_round' => $offer->offer_round,
                    'distance_meters' => $offer->distance_meters,
                    'ranking_score' => $offer->ranking_score !== null ? (float) $offer->ranking_score : null,
                    'offered_at' => $offer->offered_at?->toIso8601String(),
                    'expires_at' => $offer->expires_at?->toIso8601String(),
                    'scheduled_start_at' => $booking?->scheduled_start_at?->toIso8601String(),
                    'duration_minutes' => $booking?->duration_minutes,
                    'zone_name' => $booking?->zone?->name,
                    'address_text' => $booking?->address?->address_text,
                    'total_amount' => $booking !== null ? (float) $booking->total_amount : null,
                    'currency' => $booking?->currency,
                ];
            });

        return $this->success($offers);
    }

    public function accept(
        Request $request,
        BookingAssignment $offer,
        AcceptWorkerOfferAction $action,
    ): JsonResponse {
        $worker = $this->requireWorkerProfile($request);
        $booking = $action->execute($offer, $worker);

        return $this->success([
            'booking_id' => $booking->id,
            'booking_number' => $booking->booking_number,
            'status' => $booking->status->value,
        ]);
    }

    public function decline(
        DeclineOfferRequest $request,
        BookingAssignment $offer,
        DeclineWorkerOfferAction $action,
    ): JsonResponse {
        $worker = $this->requireWorkerProfile($request);
        $reason = $request->validated('reason');
        $declined = $action->execute($offer, $worker, is_string($reason) ? $reason : null);

        return $this->success([
            'offer_id' => $declined->id,
            'status' => $declined->status->value,
        ]);
    }

    private function requireWorkerProfile(Request $request): WorkerProfile
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile;

        if ($worker === null) {
            throw ValidationException::withMessages([
                'worker' => ['Worker profile not found for the authenticated user.'],
            ]);
        }

        return $worker;
    }
}
