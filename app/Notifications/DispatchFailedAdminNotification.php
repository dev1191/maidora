<?php

namespace App\Notifications;

use App\Domain\Booking\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Notification;

class DispatchFailedAdminNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(public readonly Booking $booking) {}

    /**
     * @return list<string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'dispatch_failed',
            'booking_id' => $this->booking->id,
            'booking_number' => $this->booking->booking_number,
            'title' => "Dispatch failed #{$this->booking->booking_number}",
            'message' => 'No eligible worker was found for this booking after all dispatch rounds.',
            'url' => route('admin.dispatch.index', absolute: false),
        ];
    }
}
