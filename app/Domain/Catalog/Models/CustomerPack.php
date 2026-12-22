<?php

namespace App\Domain\Catalog\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $customer_id
 * @property int $service_pack_id
 * @property int $remaining_visits
 * @property Carbon|null $expires_at
 * @property string $status
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'customer_id',
    'service_pack_id',
    'remaining_visits',
    'expires_at',
    'status',
])]
class CustomerPack extends Model
{
    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'remaining_visits' => 'integer',
            'expires_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<ServicePack, $this>
     */
    public function servicePack(): BelongsTo
    {
        return $this->belongsTo(ServicePack::class, 'service_pack_id');
    }
}
