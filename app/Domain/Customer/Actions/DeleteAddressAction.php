<?php

namespace App\Domain\Customer\Actions;

use App\Domain\Customer\Models\UserAddress;
use Illuminate\Support\Facades\DB;

class DeleteAddressAction
{
    public function execute(UserAddress $address): void
    {
        DB::transaction(function () use ($address): void {
            $userId = $address->user_id;
            $wasDefault = $address->is_default;

            $address->delete();

            if ($wasDefault) {
                $replacement = UserAddress::query()
                    ->where('user_id', $userId)
                    ->latest('id')
                    ->first();

                $replacement?->update(['is_default' => true]);
            }
        });
    }
}
