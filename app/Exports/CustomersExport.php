<?php

namespace App\Exports;

use App\Domain\Customer\Models\CustomerProfile;
use Illuminate\Database\Eloquent\Builder;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class CustomersExport implements FromQuery, WithHeadings, WithMapping
{
    public function query(): Builder
    {
        return CustomerProfile::query()
            ->with('user:id,phone,email,status')
            ->latest('id');
    }

    public function headings(): array
    {
        return ['ID', 'Name', 'Phone', 'Email', 'Status', 'Created At'];
    }

    /** @param CustomerProfile $row */
    public function map(mixed $row): array
    {
        return [
            $row->id,
            $row->display_name,
            $row->user?->phone ?? '',
            $row->user?->email ?? '',
            $row->user?->status?->value ?? (string) ($row->user?->status ?? ''),
            $row->created_at?->toDateTimeString() ?? '',
        ];
    }
}
