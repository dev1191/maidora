<?php

namespace App\Domain\Identity\Actions;

use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class CreateStaffUserAction
{
    /**
     * @param  array{name: string, email: string, phone?: string|null, password: string, role: string}  $data
     */
    public function execute(array $data, User $actor): User
    {
        return DB::transaction(function () use ($data, $actor): User {
            $staff = User::query()->create([
                'name' => $data['name'],
                'email' => strtolower(trim($data['email'])),
                'phone' => $data['phone'] ?? null,
                'phone_verified_at' => isset($data['phone']) ? now() : null,
                'email_verified_at' => now(),
                'password' => Hash::make($data['password']),
                'status' => UserStatus::Active,
            ]);

            $staff->syncRoles([$data['role']]);

            activity('staff')
                ->causedBy($actor)
                ->performedOn($staff)
                ->withProperties([
                    'role' => $data['role'],
                ])
                ->log('Created staff account');

            return $staff;
        });
    }
}
