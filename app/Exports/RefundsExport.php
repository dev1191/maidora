<?php

namespace App\Exports;

use App\Domain\Payment\Models\Refund;
use Illuminate\Database\Eloquent\Builder;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class RefundsExport implements FromQuery, WithHeadings, WithMapping
{
    public function query(): Builder
    {
        return Refund::query()->with('payment:id,booking_id')->latest('id');
    }

    public function headings(): array
    {
        return ['ID', 'Payment ID', 'Amount', 'Status', 'Reason', 'Created At'];
    }

    /** @param Refund $row */
    public function map(mixed $row): array
    {
        return [
            $row->id,
            $row->payment_id,
            (float) $row->amount,
            $row->status?->value ?? (string) $row->status,
            $row->reason ?? '',
            $row->created_at?->toDateTimeString() ?? '',
        ];
    }
}
