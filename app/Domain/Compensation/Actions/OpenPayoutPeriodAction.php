<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\PayoutPeriod;
use App\Enums\PayoutPeriodStatus;
use Carbon\CarbonInterface;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class OpenPayoutPeriodAction
{
    public function execute(
        string $name,
        CarbonInterface $periodStartDate,
        CarbonInterface $periodEndDate,
        string $currency = 'NPR',
        ?int $zoneId = null,
        ?string $code = null,
    ): PayoutPeriod {
        if ($periodEndDate->lt($periodStartDate)) {
            throw ValidationException::withMessages([
                'period_end_date' => 'Period end date must be on or after period start date.',
            ]);
        }

        return PayoutPeriod::query()->create([
            'code' => $code ?: 'PP-'.now()->format('Ymd').'-'.strtoupper(Str::random(5)),
            'name' => $name,
            'zone_id' => $zoneId,
            'period_start_date' => $periodStartDate->toDateString(),
            'period_end_date' => $periodEndDate->toDateString(),
            'currency' => $currency,
            'status' => PayoutPeriodStatus::Open,
        ]);
    }
}
