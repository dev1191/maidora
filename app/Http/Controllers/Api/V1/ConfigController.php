<?php

namespace App\Http\Controllers\Api\V1;

use App\Settings\GeneralSettings;
use Illuminate\Http\JsonResponse;

class ConfigController extends ApiController
{
    /**
     * Public client configuration, including the currency format the mobile
     * and web clients should apply when rendering amounts.
     */
    public function show(GeneralSettings $settings): JsonResponse
    {
        $code = default_currency('INR');

        return $this->success([
            'currency' => [
                'code' => $code,
                'symbol' => currency_symbol($code),
                'position' => $settings->currency_position === 'right' ? 'right' : 'left',
                'decimal_separator' => $settings->currency_decimal_separator === 'comma' ? 'comma' : 'dot',
            ],
        ]);
    }
}
