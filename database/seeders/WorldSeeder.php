<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Nnjeim\World\Actions\SeedAction;

class WorldSeeder extends Seeder
{
    public function run(): void
    {
        $defaultCountries = config('world.allowed_countries', ['IN', 'NP']);
        $defaultLabel = $defaultCountries !== [] ? implode(',', $defaultCountries) : 'IN,NP';

        if ($this->command !== null && ! $this->command->option('no-interaction') && ! app()->runningUnitTests()) {
            $answer = (string) $this->command->ask(
                "Add extra country ISO2 codes to include with {$defaultLabel} (comma-separated, e.g. BR,AE, or \"ALL\" for all countries)",
                $defaultLabel,
            );

            $normalized = strtoupper(trim($answer));

            if ($normalized === 'ALL') {
                config(['world.allowed_countries' => []]);
            } else {
                $countries = array_values(array_filter(array_map(
                    static fn (string $code): string => strtoupper(trim($code)),
                    explode(',', $normalized),
                )));

                $merged = array_values(array_unique(array_merge(
                    $defaultCountries !== [] ? $defaultCountries : ['IN', 'NP'],
                    $countries,
                )));

                config(['world.allowed_countries' => $merged]);
            }
        }

        if (config('world.modules.cities')) {
            @ini_set('memory_limit', '1G');
        }

        $this->call([
            SeedAction::class,
        ]);
    }
}
