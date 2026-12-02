<?php

namespace App\Domain\Catalog\Actions;

use App\Domain\Catalog\Models\ServiceCategory;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

class SaveServiceCategoryAction
{
    /**
     * Create or update a service category and optionally attach its image.
     *
     * @param  array<string, mixed>  $data
     */
    public function execute(
        array $data,
        ?UploadedFile $image = null,
        ?ServiceCategory $category = null,
    ): ServiceCategory {
        if ($category === null) {
            $category = ServiceCategory::query()->create([
                'name' => $data['name'],
                'slug' => Str::slug((string) $data['name']).'-'.Str::lower(Str::random(4)),
                'description' => $data['description'] ?? null,
                'active' => true,
                'sort_order' => (int) ServiceCategory::query()->max('sort_order') + 1,
            ]);
        } else {
            $category->update([
                'name' => $data['name'],
                'description' => $data['description'] ?? null,
            ]);
        }

        if ($image !== null) {
            $category->addMedia($image)->toMediaCollection('image');
        }

        return $category;
    }
}
