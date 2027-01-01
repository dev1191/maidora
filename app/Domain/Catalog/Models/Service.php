<?php

namespace App\Domain\Catalog\Models;

use App\Enums\PricingModel;
use Database\Factories\ServiceFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;
use Spatie\Translatable\HasTranslations;

/**
 * @property int $id
 * @property int $category_id
 * @property string $name
 * @property string $slug
 * @property string|null $description
 * @property bool $active
 * @property bool $requires_skill
 * @property int $default_duration_minutes
 * @property PricingModel $pricing_model
 * @property int|null $min_duration_minutes
 * @property int|null $max_duration_minutes
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class Service extends Model implements HasMedia
{
    /** @use HasFactory<ServiceFactory> */
    use HasFactory, HasTranslations, InteractsWithMedia;

    /** @var array<int, string> */
    public array $translatable = ['name', 'description'];

    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'description',
        'included_items',
        'excluded_items',
        'active',
        'requires_skill',
        'default_duration_minutes',
        'pricing_model',
        'min_duration_minutes',
        'max_duration_minutes',
        'sort_order',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'included_items' => 'array',
            'excluded_items' => 'array',
            'active' => 'boolean',
            'requires_skill' => 'boolean',
            'default_duration_minutes' => 'integer',
            'pricing_model' => PricingModel::class,
            'min_duration_minutes' => 'integer',
            'max_duration_minutes' => 'integer',
            'sort_order' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<ServiceCategory, $this>
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(ServiceCategory::class, 'category_id');
    }

    /**
     * @return HasMany<ServicePackage, $this>
     */
    public function packages(): HasMany
    {
        return $this->hasMany(ServicePackage::class, 'service_id')->orderBy('sort_order');
    }

    /**
     * @return HasMany<ZoneServiceRule, $this>
     */
    public function zoneRules(): HasMany
    {
        return $this->hasMany(ZoneServiceRule::class, 'service_id');
    }

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('image')
            ->useDisk('public')
            ->singleFile()
            ->acceptsMimeTypes(['image/jpeg', 'image/png', 'image/webp']);
    }

    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaConversion('thumb')
            ->nonQueued()
            ->width(400)
            ->height(250)
            ->format('webp');

        $this->addMediaConversion('card')
            ->nonQueued()
            ->width(800)
            ->height(500)
            ->format('webp');
    }

    protected static function newFactory(): ServiceFactory
    {
        return ServiceFactory::new();
    }
}
