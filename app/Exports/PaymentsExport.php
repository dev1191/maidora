<?php

namespace App\Exports;

use App\Domain\Payment\Models\Payment;
use Illuminate\Database\Eloquent\Builder;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class PaymentsExport implements FromQuery, WithHeadings, WithMapping
{
    public function query(): Builder
    {
        return Payment::query()
            ->with(['booking:id,booking_number', 'customer:id,name'])
            ->latest('id');
    }

    public function headings(): array
    {
        return ['ID', 'Booking #', 'Customer', 'Method', 'Amount', 'Status', 'Created At'];
    }

    /** @param Payment $row */
    public function map(mixed $row): array
    {
        return [
            $row->id,
            $row->booking?->booking_number ?? '',
            $row->customer?->name ?? '',
            $row->payment_method?->value ?? (string) $row->payment_method,
            (float) $row->amount,
            $row->status?->value ?? (string) $row->status,
            $row->created_at?->toDateTimeString() ?? '',
        ];
    }
}
