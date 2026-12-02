<?php

namespace App\Domain\Customer\Policies;

use App\Domain\Customer\Models\UserAddress;
use App\Models\User;

class UserAddressPolicy
{
    public function view(User $user, UserAddress $address): bool
    {
        return $address->user_id === $user->id;
    }

    public function update(User $user, UserAddress $address): bool
    {
        return $address->user_id === $user->id;
    }

    public function delete(User $user, UserAddress $address): bool
    {
        return $address->user_id === $user->id;
    }
}
