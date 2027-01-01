<?php

namespace App\Domain\Catalog\Actions;

use App\Domain\Catalog\Models\Service;
use App\Enums\PricingModel;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

class SaveServiceAction
{
    /**
     * Create or update a service and optionally attach its cover image.
     *
     * @param  array<string, mixed>  $data
     */
    public function execute(
        array $data,
        ?UploadedFile $image = null,
        ?Service $service = null,
    ): Service {
        $attributes = [
            'category_id' => (int) $data['category_id'],
            'name' => $data['name'],
            'description' => $data['description'] ?? null,
            'included_items' => array_values($data['included_items'] ?? []),
            'excluded_items' => array_values($data['excluded_items'] ?? []),
            'default_duration_minutes' => (int) $data['default_duration_minutes'],
            'pricing_model' => PricingModel::from((string) $data['pricing_model']),
            'requires_skill' => (bool) ($data['requires_skill'] ?? false),
        ];

        if ($service === null) {
            $slugSource = is_array($data['name']) ? ($data['name']['en'] ?? reset($data['name']) ?: 'service') : (string) $data['name'];
            $service = Service::query()->create([
                ...$attributes,
                'slug' => Str::slug((string) $slugSource).'-'.Str::lower(Str::random(4)),
                'active' => true,
                'sort_order' => (int) Service::query()->max('sort_order') + 1,
            ]);
        } else {
            $service->update($attributes);
        }

        if ($image !== null) {
            $service->addMedia($image)->toMediaCollection('image');
        }

        return $service;
    }
}
