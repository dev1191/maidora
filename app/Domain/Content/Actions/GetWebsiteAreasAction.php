<?php

declare(strict_types=1);

namespace App\Domain\Content\Actions;

use App\Domain\Zone\Models\ServiceZone;

class GetWebsiteAreasAction
{
    /**
     * @return array<string, mixed>
     */
    public function execute(): array
    {
        $zones = ServiceZone::query()
            ->where('active', true)
            ->orderBy('name')
            ->get([
                'id',
                'name',
                'code',
                'center_latitude',
                'center_longitude',
                'dispatch_radius_km',
                'geometry',
                'timezone',
            ]);

        return [
            'zones' => $zones,
        ];
    }
}
