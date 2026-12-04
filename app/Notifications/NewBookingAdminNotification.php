<?php

namespace App\Notifications;

use App\Domain\Booking\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class NewBookingAdminNotification extends Notification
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
            'booking_id' => $this->booking->id,
            'booking_number' => $this->booking->booking_number,
            'title' => "New booking #{$this->booking->booking_number}",
            'message' => ($this->booking->customer?->name ?? 'Customer').' placed a '.$this->booking->booking_type->value.' booking.',
            'url' => route('admin.bookings.show', $this->booking->id, false),
        ];
    }
}
