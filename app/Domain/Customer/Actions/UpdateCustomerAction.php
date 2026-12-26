<?php

namespace App\Domain\Customer\Actions;

use App\Domain\Customer\Models\CustomerProfile;
use App\Enums\UserStatus;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

class UpdateCustomerAction
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function execute(CustomerProfile $customer, array $data): CustomerProfile
    {
        return DB::transaction(function () use ($customer, $data): CustomerProfile {
            $customer->update([
                'display_name' => $data['display_name'],
            ]);

            $user = $customer->user;
            if ($user !== null) {
                $targetStatus = UserStatus::from((string) $data['status']);
                $user->update([
                    'name' => $data['display_name'],
                    'phone' => $data['phone'],
                    'email' => $data['email'] ?? null,
                    'status' => $targetStatus,
                ]);

                if (isset($data['avatar']) && $data['avatar'] instanceof UploadedFile) {
                    $user->addMedia($data['avatar'])->toMediaCollection('avatar');
                }

                if ($targetStatus === UserStatus::Blocked) {
                    $user->tokens()->delete();
                }
            }

            return $customer;
        });
    }
}
