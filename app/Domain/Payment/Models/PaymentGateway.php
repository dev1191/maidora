<?php

namespace App\Domain\Payment\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $code
 * @property string $name
 * @property string $driver
 * @property string|null $description
 * @property bool $is_active
 * @property bool $is_test_mode
 * @property array<string, string>|null $credentials
 * @property array<string, mixed>|null $config
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'code',
    'name',
    'driver',
    'description',
    'is_active',
    'is_test_mode',
    'credentials',
    'config',
    'sort_order',
])]
#[Hidden(['credentials'])]
class PaymentGateway extends Model
{
    public function credential(string $key, mixed $default = null): mixed
    {
        return ($this->credentials ?? [])[$key] ?? $default;
    }

    /**
     * Public SDK configuration safe to expose to mobile apps (never includes secrets).
     *
     * @return array<string, mixed>|null
     */
    public function publicSdkConfig(): ?array
    {
        $config = $this->config ?? [];

        return match ($this->driver) {
            'razorpay' => ($keyId = $this->credential('key_id')) ? [
                'razorpay' => [
                    'key_id' => (string) $keyId,
                ],
            ] : null,
            'stripe' => ($pubKey = $this->credential('publishable_key')) ? [
                'stripe' => [
                    'publishable_key' => (string) $pubKey,
                    'merchant_identifier' => $config['merchant_identifier'] ?? null,
                    'merchant_country_code' => (string) ($config['merchant_country_code'] ?? 'IN'),
                    'google_pay_enabled' => (bool) ($config['google_pay_enabled'] ?? false),
                    'apple_pay_enabled' => (bool) ($config['apple_pay_enabled'] ?? false),
                ],
            ] : null,
            'paypal' => ($clientId = $this->credential('client_id')) && ! empty($config['merchant_id']) ? [
                'paypal' => [
                    'client_id' => (string) $clientId,
                    'merchant_id' => (string) $config['merchant_id'],
                    'environment' => $this->is_test_mode ? 'sandbox' : 'live',
                ],
            ] : null,
            default => null,
        };
    }

    public function checkoutMode(): ?string
    {
        $mode = ($this->config ?? [])['checkout_mode'] ?? null;

        return in_array($mode, ['web', 'sdk'], true) ? $mode : null;
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'is_test_mode' => 'boolean',
            'credentials' => 'encrypted:array',
            'config' => 'array',
            'sort_order' => 'integer',
        ];
    }

    /**
     * Credential field definitions per gateway driver.
     *
     * @return array<int, array{key: string, label: string, secret: bool, placeholder: string}>
     */
    public function credentialFields(): array
    {
        return match ($this->driver) {
            'paypal' => [
                [
                    'key' => 'client_id',
                    'label' => 'Client ID',
                    'secret' => false,
                    'placeholder' => 'Enter PayPal Client ID',
                ],
                [
                    'key' => 'client_secret',
                    'label' => 'Client Secret',
                    'secret' => true,
                    'placeholder' => 'Enter PayPal Client Secret',
                ],
                [
                    'key' => 'app_id',
                    'label' => 'App ID',
                    'secret' => false,
                    'placeholder' => 'APP-80W284485P519543T',
                ],
                [
                    'key' => 'webhook_id',
                    'label' => 'Webhook ID',
                    'secret' => true,
                    'placeholder' => 'WH-XXXXXXXXXXXXXX',
                ],
            ],
            'razorpay' => [
                [
                    'key' => 'key_id',
                    'label' => 'Key ID',
                    'secret' => false,
                    'placeholder' => 'rzp_test_xxxxxxxxxxxxxx',
                ],
                [
                    'key' => 'key_secret',
                    'label' => 'Key Secret',
                    'secret' => true,
                    'placeholder' => 'Enter Razorpay Key Secret',
                ],
                [
                    'key' => 'webhook_secret',
                    'label' => 'Webhook Secret',
                    'secret' => true,
                    'placeholder' => 'Enter Razorpay Webhook Secret',
                ],
            ],
            'stripe' => [
                [
                    'key' => 'publishable_key',
                    'label' => 'Publishable Key',
                    'secret' => false,
                    'placeholder' => 'pk_test_xxxxxxxxxxxxxx',
                ],
                [
                    'key' => 'secret_key',
                    'label' => 'Secret Key',
                    'secret' => true,
                    'placeholder' => 'sk_test_xxxxxxxxxxxxxx',
                ],
                [
                    'key' => 'webhook_secret',
                    'label' => 'Webhook Signing Secret',
                    'secret' => true,
                    'placeholder' => 'whsec_xxxxxxxxxxxxxx',
                ],
            ],
            default => [],
        };
    }

    /**
     * Return safe credential state for admin UI without exposing raw secrets.
     *
     * @return array<string, array{value: string, has_value: bool, masked: string|null}>
     */
    public function safeCredentialsForAdmin(): array
    {
        $stored = $this->credentials ?? [];
        $result = [];

        foreach ($this->credentialFields() as $field) {
            $key = $field['key'];
            $raw = (string) ($stored[$key] ?? '');
            $hasValue = $raw !== '';

            if ($field['secret'] || is_demo()) {
                $trimmed = trim($raw);
                $masked = $hasValue
                    ? (is_demo()
                        ? demo_mask_secret($trimmed)
                        : str_repeat('•', max(4, min(12, strlen($trimmed) - 4))).substr($trimmed, -4))
                    : null;

                $result[$key] = [
                    'value' => '',
                    'has_value' => $hasValue,
                    'masked' => $masked,
                ];
            } else {
                $result[$key] = [
                    'value' => $raw,
                    'has_value' => $hasValue,
                    'masked' => null,
                ];
            }
        }

        return $result;
    }
}
