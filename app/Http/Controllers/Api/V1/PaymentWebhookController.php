<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Payment\Jobs\ReconcilePaymentJob;
use App\Domain\Payment\Models\PaymentGateway;
use App\Domain\Payment\Models\WebhookEvent;
use App\Domain\Payment\Services\GatewayAdapterResolver;
use App\Enums\WebhookEventStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PaymentWebhookController extends ApiController
{
    public function handle(
        Request $request,
        string $provider,
        GatewayAdapterResolver $adapterResolver,
    ): JsonResponse {
        $normalizedProvider = strtolower(trim($provider));
        $rawPayload = $request->getContent();
        $payload = $request->all();

        $eventId = (string) ($payload['event_id'] ?? $payload['id'] ?? '');
        $eventType = (string) ($payload['event_type'] ?? $payload['event'] ?? $payload['type'] ?? 'unknown');

        if ($eventId === '') {
            return response()->json([
                'message' => 'Missing provider event identifier.',
            ], 422);
        }

        /** @var PaymentGateway|null $gateway */
        $gateway = PaymentGateway::query()
            ->where('driver', $normalizedProvider)
            ->orWhere('code', $normalizedProvider)
            ->first();

        $secret = $gateway?->credentials['webhook_secret']
            ?? config("services.{$normalizedProvider}.webhook_secret");

        $signature = $request->header('X-Webhook-Signature')
            ?? $request->header('X-Razorpay-Signature')
            ?? $request->header('Stripe-Signature');

        $adapter = $adapterResolver->resolve($normalizedProvider);
        $signatureValid = $adapter->verifyWebhookSignature(
            rawPayload: $rawPayload,
            signature: is_string($signature) ? $signature : null,
            secret: is_string($secret) ? $secret : null,
        );

        if (! $signatureValid) {
            return response()->json([
                'message' => 'Invalid webhook signature.',
            ], 401);
        }

        $existing = WebhookEvent::query()
            ->where('provider', $normalizedProvider)
            ->where('provider_event_id', $eventId)
            ->first();

        if ($existing !== null) {
            return $this->success([
                'webhook_event_id' => $existing->id,
                'deduplicated' => true,
                'status' => $existing->status->value,
            ]);
        }

        $webhookEvent = WebhookEvent::query()->create([
            'provider' => $normalizedProvider,
            'provider_event_id' => $eventId,
            'event_type' => $eventType,
            'signature_valid' => true,
            'status' => WebhookEventStatus::Pending,
            'payload' => $payload,
        ]);

        ReconcilePaymentJob::dispatch($webhookEvent->id);

        return $this->success([
            'webhook_event_id' => $webhookEvent->id,
            'deduplicated' => false,
            'status' => $webhookEvent->status->value,
        ], status: 202);
    }
}
