<?php

namespace App\Domain\Identity\Actions;

use Illuminate\Validation\ValidationException;

class NormalizePhoneAction
{
    /**
     * Normalize a phone number into E.164 format.
     */
    public function execute(string $rawPhone): string
    {
        $cleaned = preg_replace('/[\s\-\(\)\.]+/', '', trim($rawPhone)) ?? '';

        if ($cleaned === '') {
            throw ValidationException::withMessages([
                'phone' => ['A valid phone number is required.'],
            ]);
        }

        if (str_starts_with($cleaned, '00')) {
            $cleaned = '+'.substr($cleaned, 2);
        }

        if (! str_starts_with($cleaned, '+')) {
            // Default to Nepal (+977) when a 10-digit local mobile number is supplied.
            if (preg_match('/^9[678]\d{8}$/', $cleaned) === 1) {
                $cleaned = '+977'.$cleaned;
            }
        }

        if (preg_match('/^\+[1-9]\d{7,14}$/', $cleaned) !== 1) {
            throw ValidationException::withMessages([
                'phone' => ['Phone number must be in valid E.164 format (e.g. +9779800000000).'],
            ]);
        }

        return $cleaned;
    }
}
