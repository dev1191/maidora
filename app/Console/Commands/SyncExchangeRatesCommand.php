<?php

namespace App\Console\Commands;

use App\Domain\Payment\Models\ExchangeRate;
use App\Models\ApiCredential;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

class SyncExchangeRatesCommand extends Command
{
    protected $signature = 'exchange-rates:sync';

    protected $description = 'Fetch latest USD exchange rates from OpenExchangeRates and store them in exchange_rates';

    public function handle(): int
    {
        $credential = ApiCredential::forProvider('openexchangerates');
        $appId = trim((string) (
            ($credential?->credentials['app_id'] ?? null)
            ?: config('services.openexchangerates.app_id')
        ));

        if ($appId === '') {
            $this->error('OPENEXCHANGERATES_APP_ID is not configured.');

            return self::FAILURE;
        }

        $response = Http::timeout(15)->get('https://openexchangerates.org/api/latest.json', [
            'app_id' => $appId,
        ]);

        if (! $response->successful()) {
            $this->error("Failed to fetch exchange rates (HTTP {$response->status()}).");

            return self::FAILURE;
        }

        $base = strtoupper((string) ($response->json('base') ?: 'USD'));
        $rates = $response->json('rates');

        if (! is_array($rates) || $rates === []) {
            $this->error('OpenExchangeRates returned an empty rates payload.');

            return self::FAILURE;
        }

        $allowedCurrencies = DB::table('currencies')
            ->pluck('code')
            ->map(fn (mixed $code): string => strtoupper(trim((string) $code)))
            ->flip()
            ->all();

        $now = now();
        $rows = [];

        foreach ($rates as $currency => $rate) {
            $code = strtoupper((string) $currency);
            if ($allowedCurrencies !== [] && ! isset($allowedCurrencies[$code])) {
                continue;
            }

            if (! is_numeric($rate) || (float) $rate <= 0) {
                continue;
            }

            $rows[] = [
                'base_currency' => $base,
                'target_currency' => $code,
                'rate' => (float) $rate,
                'source' => 'openexchangerates',
                'fetched_at' => $now,
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }

        ExchangeRate::query()->upsert(
            $rows,
            ['base_currency', 'target_currency'],
            ['rate', 'source', 'fetched_at', 'updated_at'],
        );

        $this->info('Synced '.count($rows)." exchange rates (base: {$base}).");

        return self::SUCCESS;
    }
}
