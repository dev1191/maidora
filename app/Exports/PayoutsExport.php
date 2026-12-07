<?php

namespace App\Exports;

use App\Domain\Compensation\Models\WorkerPayout;
use Illuminate\Database\Eloquent\Builder;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class PayoutsExport implements FromQuery, WithHeadings, WithMapping
{
    public function query(): Builder
    {
        return WorkerPayout::query()
            ->with('worker:id,display_name,worker_code')
            ->latest('id');
    }

    public function headings(): array
    {
        return ['ID', 'Worker', 'Worker Code', 'Currency', 'Net Amount', 'Status', 'Paid At'];
    }

    /** @param WorkerPayout $row */
    public function map(mixed $row): array
    {
        return [
            $row->id,
            $row->worker?->display_name ?? '',
            $row->worker?->worker_code ?? '',
            $row->currency,
            round($row->net_minor / 100, 2),
            $row->status?->value ?? (string) $row->status,
            $row->paid_at?->toDateTimeString() ?? '',
        ];
    }
}
