<?php

namespace App\Domain\Payment\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $base_currency
 * @property string $target_currency
 * @property string $rate
 * @property string $source
 * @property Carbon|null $fetched_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'base_currency',
    'target_currency',
    'rate',
    'source',
    'fetched_at',
])]
class ExchangeRate extends Model
{
    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'rate' => 'decimal:8',
            'fetched_at' => 'datetime',
        ];
    }

    /**
     * Convert an amount from one currency to another using USD-based rates.
     */
    public static function convert(float $amount, string $from, string $to): ?float
    {
        $from = strtoupper(trim($from));
        $to = strtoupper(trim($to));

        if ($from === $to) {
            return round($amount, 2);
        }

        $rates = self::query()
            ->where('base_currency', 'USD')
            ->whereIn('target_currency', [$from, $to])
            ->pluck('rate', 'target_currency');

        $fromRate = $from === 'USD' ? 1.0 : (float) ($rates[$from] ?? 0);
        $toRate = $to === 'USD' ? 1.0 : (float) ($rates[$to] ?? 0);

        if ($fromRate <= 0 || $toRate <= 0) {
            return null;
        }

        $inUsd = $amount / $fromRate;

        return round($inUsd * $toRate, 2);
    }
}
