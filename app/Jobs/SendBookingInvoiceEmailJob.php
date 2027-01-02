<?php

declare(strict_types=1);

namespace App\Jobs;

use App\Domain\Booking\Models\Booking;
use App\Settings\AppearanceSettings;
use App\Settings\GeneralSettings;
use App\Settings\PricingSettings;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;

class SendBookingInvoiceEmailJob implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [10, 60, 300];

    public function __construct(
        public readonly int $bookingId,
    ) {}

    public function handle(): void
    {
        $booking = Booking::query()
            ->with(['customer', 'items', 'payments'])
            ->find($this->bookingId);

        if ($booking === null || blank($booking->customer?->email)) {
            return;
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
            function ($message) use ($booking, $pdf, $general): void {
                $message->to($booking->customer->email)
                    ->subject(sprintf('%s - Invoice %s', $general->platform_name ?? 'Maidora', $booking->booking_number))
                    ->attachData($pdf->output(), "invoice-{$booking->booking_number}.pdf", [
                        'mime' => 'application/pdf',
                    ]);
            }
        );
    }
}
