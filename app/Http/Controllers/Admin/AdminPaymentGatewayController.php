<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Payment\Models\PaymentGateway;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdatePaymentGatewayRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class AdminPaymentGatewayController extends Controller
{
    public function update(
        UpdatePaymentGatewayRequest $request,
        PaymentGateway $paymentGateway,
    ): RedirectResponse {
        Gate::authorize('settings.manage');

        $validated = $request->validated();
        $incomingCredentials = $validated['credentials'] ?? [];
        $existingCredentials = $paymentGateway->credentials ?? [];
        $updatedCredentials = $existingCredentials;

        foreach ($paymentGateway->credentialFields() as $field) {
            $key = $field['key'];

            if (! array_key_exists($key, $incomingCredentials)) {
                continue;
            }

            $value = trim((string) ($incomingCredentials[$key] ?? ''));

            if ($field['secret']) {
                // Keep existing secret when the field is left blank on update.
                if ($value !== '') {
                    $updatedCredentials[$key] = $value;
                }
            } else {
                $updatedCredentials[$key] = $value;
            }
        }

        $before = [
            'is_active' => $paymentGateway->is_active,
            'is_test_mode' => $paymentGateway->is_test_mode,
            'sort_order' => $paymentGateway->sort_order,
        ];

        $config = $paymentGateway->config ?? [];
        if (array_key_exists('supported_currencies', $validated)) {
            $currencies = array_values(array_unique(array_filter(
                array_map(
                    fn (string $code): string => strtoupper(trim($code)),
                    explode(',', (string) ($validated['supported_currencies'] ?? '')),
                ),
                fn (string $code): bool => strlen($code) === 3,
            )));
            $config['supported_currencies'] = $currencies;
        }

        if (array_key_exists('checkout_mode', $validated)) {
            $mode = $validated['checkout_mode'];
            $config['checkout_mode'] = in_array($mode, ['web', 'sdk'], true) ? $mode : null;
        }

        foreach (['merchant_country_code', 'merchant_identifier', 'merchant_id'] as $configKey) {
            if (array_key_exists($configKey, $validated)) {
                $val = trim((string) ($validated[$configKey] ?? ''));
                $config[$configKey] = $val !== '' ? $val : null;
            }
        }

        foreach (['google_pay_enabled', 'apple_pay_enabled'] as $boolKey) {
            if (array_key_exists($boolKey, $validated)) {
                $config[$boolKey] = (bool) $validated[$boolKey];
            }
        }

        $paymentGateway->update([
            'is_active' => (bool) $validated['is_active'],
            'is_test_mode' => (bool) $validated['is_test_mode'],
            'sort_order' => (int) $validated['sort_order'],
            'credentials' => $updatedCredentials,
            'config' => $config,
        ]);

        activity('settings')
            ->performedOn($paymentGateway)
            ->causedBy($request->user())
            ->withProperties([
                'gateway' => $paymentGateway->code,
                'before' => $before,
                'after' => [
                    'is_active' => $paymentGateway->is_active,
                    'is_test_mode' => $paymentGateway->is_test_mode,
                    'sort_order' => $paymentGateway->sort_order,
                ],
            ])
            ->log("Updated {$paymentGateway->name} payment gateway settings");

        return back()->with('success', __('messages.gateway.updated', ['name' => $paymentGateway->name]));
    }
}
