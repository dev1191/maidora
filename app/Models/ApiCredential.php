<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

/**
 * @property int $id
 * @property string $provider
 * @property string $name
 * @property string|null $description
 * @property array<string, mixed>|null $credentials
 * @property string|null $file_path
 * @property bool $is_active
 * @property array<string, mixed>|null $meta
 * @property int|null $updated_by
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class ApiCredential extends Model
{
    use LogsActivity;

    protected $fillable = [
        'provider',
        'name',
        'description',
        'credentials',
        'file_path',
        'is_active',
        'meta',
        'updated_by',
    ];

    protected $hidden = [
        'credentials',
        'file_path',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'credentials' => 'encrypted:array',
            'is_active' => 'boolean',
            'meta' => 'array',
        ];
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['provider', 'name', 'is_active', 'meta'])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
    }

    public static function forProvider(string $provider): ?self
    {
        return self::query()
            ->where('provider', $provider)
            ->first();
    }

    public function hasCredentials(): bool
    {
        return ($this->credentials !== null && $this->credentials !== [])
            || ($this->file_path !== null && $this->file_path !== '');
    }

    /**
     * Safe metadata for Admin UI without exposing private keys or secrets.
     *
     * @return array<string, mixed>
     */
    public function safeSummary(): array
    {
        $meta = $this->meta ?? [];

        if (is_demo() && $meta !== []) {
            if (isset($meta['client_email']) && is_string($meta['client_email'])) {
                $meta['client_email'] = demo_mask_email($meta['client_email']);
            }
            if (isset($meta['project_id']) && is_string($meta['project_id'])) {
                $meta['project_id'] = demo_mask_secret($meta['project_id']);
            }
        }

        return [
            'id' => $this->id,
            'provider' => $this->provider,
            'name' => $this->name,
            'description' => $this->description,
            'is_active' => $this->is_active,
            'has_credentials' => $this->hasCredentials(),
            'meta' => $meta,
            'updated_at_formatted' => format_datetime($this->updated_at),
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}
