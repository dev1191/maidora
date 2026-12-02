<?php

namespace App\Support;

use Illuminate\Support\Facades\Log;

final class LoggingContext
{
    /** @var list<string> */
    private const array REDACTED_KEYS = [
        'otp',
        'code',
        'password',
        'token',
        'secret',
        'phone',
        'email',
        'account_identifier',
        'account_identifier_encrypted',
        'authorization',
    ];

    /**
     * @param  array{
     *     request_id?: string|null,
     *     booking_id?: int|null,
     *     dispatch_id?: int|null,
     *     offer_id?: int|null,
     *     worker_id?: int|null,
     *     customer_id?: int|null,
     *     job_id?: string|int|null,
     * }  $context
     */
    public static function attach(array $context): void
    {
        $filtered = array_filter(
            $context,
            static fn (mixed $value): bool => $value !== null && $value !== '',
        );

        if ($filtered !== []) {
            Log::withContext($filtered);
        }
    }

    /**
     * Redact sensitive PII, OTPs, secrets, and credentials before logging.
     *
     * @param  array<string, mixed>  $payload
     * @return array<string, mixed>
     */
    public static function redact(array $payload): array
    {
        $clean = [];

        foreach ($payload as $key => $value) {
            $normalized = strtolower((string) $key);

            if (in_array($normalized, self::REDACTED_KEYS, true)) {
                $clean[$key] = '[REDACTED]';

                continue;
            }

            if (is_array($value)) {
                $clean[$key] = self::redact($value);

                continue;
            }

            $clean[$key] = $value;
        }

        return $clean;
    }
}
