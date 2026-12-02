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

        $paymentGateway->update([
            'is_active' => (bool) $validated['is_active'],
            'is_test_mode' => (bool) $validated['is_test_mode'],
            'sort_order' => (int) $validated['sort_order'],
            'credentials' => $updatedCredentials,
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

        return back()->with('success', "{$paymentGateway->name} settings updated successfully.");
    }
}
