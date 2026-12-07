<?php

namespace App\Exports;

use App\Domain\Compensation\Models\WorkerEarning;
use Illuminate\Database\Eloquent\Builder;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class WorkerEarningsExport implements FromQuery, WithHeadings, WithMapping
{
    public function __construct(
        private readonly string $period = 'monthly',
        private readonly string $search = '',
        private readonly int $zoneId = 0,
    ) {}

    /**
     * @return Builder<WorkerEarning>
     */
    public function query(): Builder
    {
        $startDate = match ($this->period) {
            'daily' => now()->startOfDay()->toDateString(),
            'weekly' => now()->startOfWeek()->toDateString(),
            'monthly' => now()->startOfMonth()->toDateString(),
            default => null,
        };

        return WorkerEarning::query()
            ->with('worker:id,display_name,worker_code')
            ->when($startDate !== null, fn ($q) => $q->where('earning_date', '>=', $startDate))
            ->when($this->zoneId > 0, fn ($q) => $q->whereHas('worker', fn ($w) => $w->where('home_zone_id', $this->zoneId)))
            ->when($this->search !== '', fn ($q) => $q->whereHas('worker', fn ($w) => $w
                ->where('display_name', 'like', "%{$this->search}%")
                ->orWhere('worker_code', 'like', "%{$this->search}%")))
            ->latest('earning_date');
    }

    /**
     * @return list<string>
     */
    public function headings(): array
    {
        return ['Date', 'Worker', 'Worker Code', 'Currency', 'Gross', 'Reversals', 'Net', 'Available', 'Paid'];
    }

    /**
     * @param  WorkerEarning  $row
     * @return list<string|float>
     */
    public function map(mixed $row): array
    {
        return [
            $row->earning_date->toDateString(),
            $row->worker?->display_name ?? 'Worker',
            $row->worker?->worker_code ?? '',
            $row->currency,
            round($row->gross_minor / 100, 2),
            round($row->reversal_minor / 100, 2),
            round($row->net_minor / 100, 2),
            round($row->available_minor / 100, 2),
            round($row->paid_minor / 100, 2),
        ];
    }
}
