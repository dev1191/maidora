<?php

namespace App\Exports;

use App\Domain\Booking\Models\Booking;
use Illuminate\Database\Eloquent\Builder;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class BookingsExport implements FromQuery, WithHeadings, WithMapping
{
    public function __construct(
        private readonly ?string $bookingType = null,
    ) {}

    public function query(): Builder
    {
        return Booking::query()
            ->with(['customer:id,name,phone', 'zone:id,name'])
            ->when($this->bookingType !== null, fn ($q) => $q->where('booking_type', $this->bookingType))
            ->latest('id');
    }

    public function headings(): array
    {
        return ['Booking #', 'Type', 'Customer', 'Phone', 'Zone', 'Status', 'Duration (min)', 'Total', 'Created At'];
    }

    /** @param Booking $row */
    public function map(mixed $row): array
    {
        return [
            $row->booking_number,
            $row->booking_type?->value ?? (string) $row->booking_type,
            $row->customer?->name ?? 'Guest',
            $row->customer?->phone ?? '',
            $row->zone?->name ?? '',
            $row->status?->value ?? (string) $row->status,
            (int) $row->duration_minutes,
            (float) $row->total_amount,
            $row->created_at?->toDateTimeString() ?? '',
        ];
    }
}
