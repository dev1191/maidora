<?php

namespace App\Domain\Catalog\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class ServicePack extends Model
{
    protected $fillable = [
        'name',
        'description',
        'visit_count',
        'duration_minutes',
        'validity_days',
        'price',
        'original_price',
        'is_active',
    ];

    protected static function booted(): void
    {
        static::saved(fn () => Cache::forget('service_packs:active'));
        static::deleted(fn () => Cache::forget('service_packs:active'));
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'visit_count' => 'integer',
            'duration_minutes' => 'integer',
            'validity_days' => 'integer',
            'price' => 'integer',
            'original_price' => 'integer',
            'is_active' => 'boolean',
        ];
    }
}
