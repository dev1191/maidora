<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Customer\Actions\CreateAddressAction;
use App\Domain\Customer\Actions\DeleteAddressAction;
use App\Domain\Customer\Actions\UpdateAddressAction;
use App\Domain\Customer\Models\UserAddress;
use App\Http\Requests\Api\V1\StoreAddressRequest;
use App\Http\Requests\Api\V1\UpdateAddressRequest;
use App\Http\Resources\Api\V1\AddressResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class AddressController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $addresses = $user->addresses()->orderByDesc('is_default')->latest('id')->get();

        return $this->success(AddressResource::collection($addresses));
    }

    public function store(StoreAddressRequest $request, CreateAddressAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $address = $action->execute($user, $request->validated());

        return $this->success(AddressResource::make($address), status: 201);
    }

    public function update(UpdateAddressRequest $request, UserAddress $address, UpdateAddressAction $action): JsonResponse
    {
        Gate::authorize('update', $address);

        $updated = $action->execute($address, $request->validated());

        return $this->success(AddressResource::make($updated));
    }

    public function destroy(UserAddress $address, DeleteAddressAction $action): JsonResponse
    {
        Gate::authorize('delete', $address);

        $action->execute($address);

        return $this->success(['deleted' => true]);
    }
}
