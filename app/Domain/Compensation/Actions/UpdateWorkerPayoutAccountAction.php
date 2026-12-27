<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\WorkerPayoutAccount;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\PayoutAccountVerificationStatus;
use App\Enums\PayoutMethod;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class UpdateWorkerPayoutAccountAction
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function execute(
        WorkerProfile $worker,
        array $data,
        ?WorkerPayoutAccount $account = null,
    ): WorkerPayoutAccount {
        return DB::transaction(function () use ($worker, $data, $account): WorkerPayoutAccount {
            // If setting as default, unset other default accounts for this worker
            if (isset($data['is_default']) && $data['is_default'] === true) {
                WorkerPayoutAccount::query()
                    ->where('worker_profile_id', $worker->id)
                    ->update(['is_default' => false]);
            }

            $account = $account ?? WorkerPayoutAccount::query()->create([
                'worker_profile_id' => $worker->id,
                'method' => $data['method'] ?? PayoutMethod::BankTransfer,
                'account_label' => $data['account_label'] ?? '',
                'holder_name' => $data['holder_name'] ?? '',
                'account_identifier_encrypted' => $data['account_identifier_encrypted'] ?? '',
                'account_last4' => $data['account_last4'] ?? '',
                'verification_status' => PayoutAccountVerificationStatus::Pending,
                'is_default' => $data['is_default'] ?? false,
                'active' => $data['active'] ?? true,
            ]);

            $updates = [];

            if (isset($data['method'])) {
                $updates['method'] = $data['method'];
            }
            if (isset($data['account_label'])) {
                $updates['account_label'] = $data['account_label'];
            }
            if (isset($data['holder_name'])) {
                $updates['holder_name'] = $data['holder_name'];
            }
            if (isset($data['account_identifier_encrypted'])) {
                $updates['account_identifier_encrypted'] = $data['account_identifier_encrypted'];
            }
            if (isset($data['account_last4'])) {
                $updates['account_last4'] = $data['account_last4'];
            }
            if (isset($data['is_default'])) {
                $updates['is_default'] = (bool) $data['is_default'];
            }
            if (isset($data['active'])) {
                $updates['active'] = (bool) $data['active'];
            }

            if (empty($updates)) {
                throw ValidationException::withMessages([
                    'account' => ['No updatable fields provided.'],
                ]);
            }

            $account->update($updates);

            return $account->fresh();
        });
    }

    public function delete(WorkerProfile $worker, WorkerPayoutAccount $account): void
    {
        if ($account->worker_profile_id !== $worker->id) {
            abort(403, 'This payout account does not belong to you.');
        }

        // Prevent deleting the only active default account
        if ($account->is_default && $account->active) {
            $hasOtherActive = WorkerPayoutAccount::query()
                ->where('worker_profile_id', $worker->id)
                ->where('id', '!=', $account->id)
                ->where('active', true)
                ->exists();

            if (! $hasOtherActive) {
                throw ValidationException::withMessages([
                    'account' => ['Cannot delete your only active payout account.'],
                ]);
            }
        }

        $account->delete();
    }
}
