<?php

namespace App\Domain\Customer\Actions;

use App\Models\User;
use Illuminate\Support\Facades\DB;

class UpdateEmergencyContactsAction
{
    /**
     * @param  array<int, array<string, mixed>>  $contacts
     * @return array<int, array<string, mixed>>
     */
    public function execute(User $user, array $contacts): array
    {
        return DB::transaction(function () use ($user, $contacts): array {
            // Deactivate all existing emergency contacts
            $user->emergencyContacts()->update(['is_primary' => false]);

            $created = [];

            foreach ($contacts as $contact) {
                $isPrimary = (bool) ($contact['is_primary'] ?? false);

                if ($isPrimary) {
                    // Ensure only one primary contact
                    $user->emergencyContacts()->update(['is_primary' => false]);
                }

                $createdContact = $user->emergencyContacts()->create([
                    'name' => $contact['name'],
                    'relationship' => $contact['relationship'],
                    'phone' => $contact['phone'],
                    'email' => $contact['email'] ?? null,
                    'is_primary' => $isPrimary,
                ]);

                $created[] = [
                    'id' => $createdContact->id,
                    'name' => $createdContact->name,
                    'relationship' => $createdContact->relationship,
                    'phone' => $createdContact->phone,
                    'email' => $createdContact->email,
                    'is_primary' => (bool) $createdContact->is_primary,
                    'created_at' => $createdContact->created_at->toIso8601String(),
                    'updated_at' => $createdContact->updated_at->toIso8601String(),
                ];
            }

            return $created;
        });
    }

    public function delete(User $user, int $contactId): void
    {
        $contact = $user->emergencyContacts()->where('id', $contactId)->firstOrFail();
        $contact->delete();
    }
}
