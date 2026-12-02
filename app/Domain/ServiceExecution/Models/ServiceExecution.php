<?php

namespace App\Domain\ServiceExecution\Models;

use App\Domain\Booking\Models\Booking;
use App\Domain\Worker\Models\WorkerProfile;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

/**
 * @property int $id
 * @property int $booking_id
 * @property int $worker_id
 * @property Carbon|null $arrival_at
 * @property Carbon|null $start_at
 * @property Carbon|null $finish_at
 * @property string|null $arrival_verification_method
 * @property Carbon|null $customer_pin_verified_at
 * @property array<int, mixed>|null $checklist_snapshot
 * @property array<int, string>|null $proof_paths
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class ServiceExecution extends Model implements HasMedia
{
    use InteractsWithMedia;

    protected $fillable = [
        'booking_id',
        'worker_id',
        'arrival_at',
        'start_at',
        'finish_at',
        'arrival_verification_method',
        'customer_pin_verified_at',
        'checklist_snapshot',
        'proof_paths',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'arrival_at' => 'datetime',
            'start_at' => 'datetime',
            'finish_at' => 'datetime',
            'customer_pin_verified_at' => 'datetime',
            'checklist_snapshot' => 'array',
            'proof_paths' => 'array',
        ];
    }

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('before_photos')
            ->useDisk('local')
            ->acceptsMimeTypes(['image/jpeg', 'image/png', 'image/webp']);

        $this->addMediaCollection('after_photos')
            ->useDisk('local')
            ->acceptsMimeTypes(['image/jpeg', 'image/png', 'image/webp']);
    }

    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaConversion('thumb')
            ->nonQueued()
            ->width(400)
            ->height(400)
            ->format('webp');
    }

    /**
     * @return BelongsTo<Booking, $this>
     */
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class, 'booking_id');
    }

    /**
     * @return BelongsTo<WorkerProfile, $this>
     */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_id');
    }
}
