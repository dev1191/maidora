<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Identity\Actions\RegisterCustomerAction;
use App\Domain\Identity\Actions\RegisterWorkerAction;
use App\Http\Requests\Api\V1\RegisterCustomerRequest;
use App\Http\Requests\Api\V1\RegisterWorkerRequest;
use App\Http\Resources\Api\V1\UserResource;
use Illuminate\Http\JsonResponse;

class AuthRegistrationController extends ApiController
{
    public function registerCustomer(
        RegisterCustomerRequest $request,
        RegisterCustomerAction $action,
    ): JsonResponse {
        $result = $action->execute($request->validated());

        return $this->success([
            'token' => $result['token'],
            'token_type' => 'Bearer',
            'user' => UserResource::make($result['user']),
        ], status: 201);
    }

    public function registerWorker(
        RegisterWorkerRequest $request,
        RegisterWorkerAction $action,
    ): JsonResponse {
        $result = $action->execute($request->validated());

        return $this->success([
            'token' => $result['token'],
            'token_type' => 'Bearer',
            'user' => UserResource::make($result['user']),
        ], status: 201);
    }
}
