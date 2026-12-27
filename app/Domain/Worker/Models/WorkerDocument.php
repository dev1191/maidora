<?php

namespace App\Domain\Worker\Models;

use App\Enums\WorkerDocumentStatus;
use App\Models\User;
use Database\Factories\WorkerDocumentFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

/**
 * @property int $id
 * @property int $worker_id
 * @property int $document_type_id
 * @property string $storage_path
 * @property string|null $original_filename
 * @property string|null $mime_type
 * @property string|null $document_number
 * @property Carbon|null $issued_at
 * @property Carbon|null $expires_at
 * @property WorkerDocumentStatus $status
 * @property int|null $reviewed_by
 * @property Carbon|null $reviewed_at
 * @property string|null $rejection_reason
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerDocument extends Model implements HasMedia
{
    /** @use HasFactory<WorkerDocumentFactory> */
    use HasFactory, InteractsWithMedia;

    protected $fillable = [
        'worker_id',
        'document_type_id',
        'storage_path',
        'original_filename',
        'mime_type',
        'document_number',
        'issued_at',
        'expires_at',
        'status',
        'reviewed_by',
        'reviewed_at',
        'rejection_reason',
    ];

    protected $hidden = [
        'storage_path',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'issued_at' => 'date',
            'expires_at' => 'date',
            'status' => WorkerDocumentStatus::class,
            'reviewed_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<WorkerProfile, $this>
     */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_id');
    }

    /**
     * @return BelongsTo<WorkerDocumentType, $this>
     */
    public function documentType(): BelongsTo
    {
        return $this->belongsTo(WorkerDocumentType::class, 'document_type_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }

    public function isExpired(): bool
    {
        return $this->expires_at !== null && $this->expires_at->isPast();
    }

    public function registerMediaCollections(): void
    {
        $mediaDisk = config('media-library.disk_name');
        $disk = in_array($mediaDisk, ['r2', 's3', 'spaces'], true) ? $mediaDisk : 'local';

        $this->addMediaCollection('document')
            ->useDisk($disk)
            ->singleFile()
            ->acceptsMimeTypes(['image/jpeg', 'image/png', 'image/webp', 'application/pdf']);
    }

    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaConversion('preview')
            ->nonQueued()
            ->width(800)
            ->height(800)
            ->format('webp');
    }

    protected static function newFactory(): WorkerDocumentFactory
    {
        return WorkerDocumentFactory::new();
    }
}
