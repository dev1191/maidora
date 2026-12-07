<?php

namespace App\Exports;

use App\Domain\Worker\Models\WorkerProfile;
use Illuminate\Database\Eloquent\Builder;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class WorkersExport implements FromQuery, WithHeadings, WithMapping
{
    public function query(): Builder
    {
        return WorkerProfile::query()
            ->with(['user:id,phone,email', 'homeZone:id,name'])
            ->latest('id');
    }

    public function headings(): array
    {
        return ['Worker Code', 'Name', 'Phone', 'Email', 'Zone', 'Approval Status', 'Availability', 'Rating'];
    }

    /** @param WorkerProfile $row */
    public function map(mixed $row): array
    {
        return [
            $row->worker_code,
            $row->display_name,
            $row->user?->phone ?? '',
            $row->user?->email ?? '',
            $row->homeZone?->name ?? '',
            $row->approval_status?->value ?? (string) $row->approval_status,
            $row->availability_status?->value ?? (string) $row->availability_status,
            (float) ($row->rating_average ?? 0),
        ];
    }
}
