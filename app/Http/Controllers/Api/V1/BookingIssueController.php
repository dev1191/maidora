<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Support\Actions\ReportBookingIssueAction;
use App\Enums\BookingIssueSeverity;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class BookingIssueController extends ApiController
{
    public function store(
        Request $request,
        Booking $booking,
        ReportBookingIssueAction $action,
    ): JsonResponse {
        $validated = $request->validate([
            'category' => ['required', 'string', 'max:60'],
            'severity' => ['nullable', Rule::enum(BookingIssueSeverity::class)],
            'title' => ['required', 'string', 'max:160'],
            'description' => ['required', 'string', 'max:3000'],
            'attachments' => ['nullable', 'array', 'max:5'],
            'attachments.*' => ['string', 'max:255'],
        ]);

        /** @var User $user */
        $user = $request->user();

        $issue = $action->execute(
            booking: $booking,
            reporter: $user,
            category: $validated['category'],
            title: $validated['title'],
            description: $validated['description'],
            severity: isset($validated['severity'])
                ? BookingIssueSeverity::from((string) $validated['severity'])
                : BookingIssueSeverity::Medium,
            attachments: $validated['attachments'] ?? null,
        );

        return $this->success([
            'id' => $issue->id,
            'issue_number' => $issue->issue_number,
            'booking_id' => $issue->booking_id,
            'category' => $issue->category,
            'severity' => $issue->severity->value,
            'status' => $issue->status->value,
            'title' => $issue->title,
            'ticket_id' => $issue->ticket?->id,
            'ticket_number' => $issue->ticket?->ticket_number,
            'created_at' => $issue->created_at?->toIso8601String(),
        ], status: 201);
    }
}
