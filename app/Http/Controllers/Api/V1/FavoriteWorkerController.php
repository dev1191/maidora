<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Worker\Models\WorkerProfile;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class FavoriteWorkerController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $favorites = DB::table('customer_favorite_workers')
            ->join('worker_profiles', 'customer_favorite_workers.worker_id', '=', 'worker_profiles.id')
            ->join('users', 'worker_profiles.user_id', '=', 'users.id')
            ->where('customer_favorite_workers.customer_id', $user->id)
            ->select([
                'worker_profiles.id',
                'users.name',
                'worker_profiles.rating_average',
                'worker_profiles.rating_count',
                'worker_profiles.approval_status',
                'customer_favorite_workers.created_at as favorited_at',
            ])
            ->orderByDesc('customer_favorite_workers.id')
            ->get();

        return $this->success($favorites);
    }

    public function store(Request $request, WorkerProfile $worker): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        DB::table('customer_favorite_workers')->updateOrInsert(
            [
                'customer_id' => $user->id,
                'worker_id' => $worker->id,
            ],
            [
                'updated_at' => now(),
                'created_at' => now(),
            ],
        );

        return $this->success(['favorited' => true, 'worker_id' => $worker->id], status: 201);
    }

    public function destroy(Request $request, WorkerProfile $worker): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        DB::table('customer_favorite_workers')
            ->where('customer_id', $user->id)
            ->where('worker_id', $worker->id)
            ->delete();

        return $this->success(['favorited' => false, 'worker_id' => $worker->id]);
    }
}
