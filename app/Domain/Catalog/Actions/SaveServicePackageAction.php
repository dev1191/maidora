<?php

namespace App\Domain\Catalog\Actions;

use App\Domain\Catalog\Models\ServicePackage;
use Illuminate\Support\Facades\DB;

class SaveServicePackageAction
{
    /**
     * Create or update a service package and sync its add-ons.
     *
     * @param  array<string, mixed>  $data
     */
    public function execute(array $data, ?ServicePackage $package = null): ServicePackage
    {
        return DB::transaction(function () use ($data, $package): ServicePackage {
            $currency = $data['currency'] ?? null;
            $resolvedCurrency = is_string($currency) && trim($currency) !== ''
                ? strtoupper(trim($currency))
                : default_currency();

            $attributes = [
                'service_id' => (int) $data['service_id'],
                'name' => $data['name'],
                'description' => $data['description'] ?? null,
                'duration_minutes' => (int) $data['duration_minutes'],
                'base_price' => number_format((float) $data['base_price'], 2, '.', ''),
                'currency' => $resolvedCurrency,
            ];

            if ($package === null) {
                $package = ServicePackage::query()->create([
                    ...$attributes,
                    'active' => true,
                    'sort_order' => (int) ServicePackage::query()->max('sort_order') + 1,
                ]);

                if (! empty($data['addon_ids'])) {
                    $package->addons()->sync($data['addon_ids']);
                }

                return $package;
            }

            $package->update($attributes);

            if (array_key_exists('addon_ids', $data)) {
                $package->addons()->sync($data['addon_ids']);
            }

            return $package;
        });
    }
}
