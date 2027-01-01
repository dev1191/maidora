<?php

namespace App\Domain\Worker\Models;

use Database\Factories\WorkerDocumentTypeFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Spatie\Translatable\HasTranslations;

/**
 * @property int $id
 * @property string $name
 * @property string $slug
 * @property string|null $description
 * @property bool $is_required
 * @property bool $requires_expiry
 * @property bool $is_active
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerDocumentType extends Model
{
    /** @use HasFactory<WorkerDocumentTypeFactory> */
    use HasFactory, HasTranslations;

    /** @var array<int, string> */
    public array $translatable = ['name', 'description'];

    protected $fillable = [
        'name',
        'slug',
        'description',
        'is_required',
        'requires_expiry',
        'is_active',
        'sort_order',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_required' => 'boolean',
            'requires_expiry' => 'boolean',
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    /**
     * @return HasMany<WorkerDocument, $this>
     */
    public function documents(): HasMany
    {
        return $this->hasMany(WorkerDocument::class, 'document_type_id');
    }

    protected static function newFactory(): WorkerDocumentTypeFactory
    {
        return WorkerDocumentTypeFactory::new();
    }
}
