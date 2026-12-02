<?php

namespace App\Domain\Catalog\Actions;

use App\Domain\Catalog\Models\Addon;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

class SaveAddonAction
{
    /**
     * Create or update an add-on and optionally attach its image.
     *
     * @param  array<string, mixed>  $data
     */
    public function execute(
        array $data,
        ?UploadedFile $image = null,
        ?Addon $addon = null,
    ): Addon {
        $currency = $data['currency'] ?? null;
        $resolvedCurrency = is_string($currency) && trim($currency) !== ''
            ? strtoupper(trim($currency))
            : default_currency();

        $attributes = [
            'name' => $data['name'],
            'description' => $data['description'] ?? null,
            'price' => number_format((float) $data['price'], 2, '.', ''),
            'currency' => $resolvedCurrency,
            'duration_delta_minutes' => (int) $data['duration_delta_minutes'],
        ];

        if ($addon === null) {
            $addon = Addon::query()->create([
                ...$attributes,
                'slug' => Str::slug((string) $data['name']).'-'.Str::lower(Str::random(4)),
                'active' => true,
            ]);
        } else {
            $addon->update($attributes);
        }

        if ($image !== null) {
            $addon->addMedia($image)->toMediaCollection('image');
        }

        return $addon;
    }
}
