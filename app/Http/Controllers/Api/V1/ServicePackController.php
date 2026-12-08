<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Payment\Actions\DebitCustomerWalletAction;
use App\Enums\PaymentMethod;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class ServicePackController extends ApiController
{
    public function index(): JsonResponse
    {
        $packs = DB::table('service_packs')
            ->where('is_active', true)
            ->orderBy('price')
            ->get();

        return $this->success($packs);
    }

    public function myPacks(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $packs = DB::table('customer_packs')
            ->join('service_packs', 'customer_packs.service_pack_id', '=', 'service_packs.id')
            ->where('customer_packs.customer_id', $user->id)
            ->where('customer_packs.status', 'active')
            ->where('customer_packs.remaining_visits', '>', 0)
            ->where('customer_packs.expires_at', '>', now())
            ->select([
                'customer_packs.id',
                'customer_packs.service_pack_id',
                'service_packs.name',
                'service_packs.duration_minutes',
                'customer_packs.remaining_visits',
                'customer_packs.expires_at',
            ])
            ->orderBy('customer_packs.expires_at')
            ->get();

        return $this->success($packs);
    }

    public function purchase(Request $request, int $pack, DebitCustomerWalletAction $debitWallet): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $validated = $request->validate([
            'payment_method' => ['required', Rule::enum(PaymentMethod::class)],
        ]);

        $servicePack = DB::table('service_packs')
            ->where('id', $pack)
            ->where('is_active', true)
            ->first();

        if (! $servicePack) {
            return $this->error('Service pack not found.', status: 404);
        }

        $method = PaymentMethod::from((string) $validated['payment_method']);

        if ($method === PaymentMethod::Wallet && (int) $servicePack->price > 0) {
            $debitWallet->execute(
                customer: $user,
                amount: (float) $servicePack->price,
                description: "Purchased service pack: {$servicePack->name}",
            );
        }

        $status = $method === PaymentMethod::Wallet ? 'active' : 'pending_payment';

        $customerPackId = DB::table('customer_packs')->insertGetId([
            'customer_id' => $user->id,
            'service_pack_id' => $servicePack->id,
            'remaining_visits' => $servicePack->visit_count,
            'expires_at' => now()->addDays((int) $servicePack->validity_days),
            'status' => $status,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return $this->success([
            'customer_pack_id' => $customerPackId,
            'status' => $status,
            'payment_method' => $method->value,
            'amount' => (int) $servicePack->price,
            'remaining_visits' => (int) $servicePack->visit_count,
        ], status: 201);
    }
}
