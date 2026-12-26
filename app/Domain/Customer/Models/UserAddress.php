<?php

namespace App\Domain\Customer\Models;

use App\Domain\Zone\Models\ServiceZone;
use App\Models\User;
use Database\Factories\UserAddressFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $user_id
 * @property string $label
 * @property string $address_text
 * @property string $latitude
 * @property string $longitude
 * @property string|null $place_id
 * @property int|null $zone_id
 * @property string|null $instructions
 * @property array<string, bool>|null $home_preferences
 * @property array<string, mixed>|null $home_profile
 * @property bool $is_default
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class UserAddress extends Model
{
    /** @use HasFactory<UserAddressFactory> */
    use HasFactory;

    protected $fillable = [
        'user_id',
        'label',
        'address_text',
        'latitude',
        'longitude',
        'place_id',
        'zone_id',
        'instructions',
        'home_preferences',
        'home_profile',
        'is_default',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'latitude' => 'decimal:7',
            'longitude' => 'decimal:7',
            'home_preferences' => 'array',
            'home_profile' => 'array',
            'is_default' => 'boolean',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return BelongsTo<ServiceZone, $this>
     */
    public function zone(): BelongsTo
    {
        return $this->belongsTo(ServiceZone::class, 'zone_id');
    }

    protected static function newFactory(): UserAddressFactory
    {
        return UserAddressFactory::new();
    }
}
