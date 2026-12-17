<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Customer\Actions\UpdateEmergencyContactsAction;
use App\Domain\Customer\Models\EmergencyContact;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EmergencyContactController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $contacts = $user->emergencyContacts()->orderBy('is_primary', 'desc')->orderBy('id')->get();

        return $this->success($contacts->map(function ($contact) {
            return [
                'id' => $contact->id,
                'name' => $contact->name,
                'relationship' => $contact->relationship,
                'phone' => $contact->phone,
                'email' => $contact->email,
                'is_primary' => (bool) $contact->is_primary,
                'created_at' => $contact->created_at->toIso8601String(),
                'updated_at' => $contact->updated_at->toIso8601String(),
            ];
        }));
    }

    public function store(Request $request, UpdateEmergencyContactsAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $validated = $request->validate([
            'contacts' => ['required', 'array', 'min:1', 'max:5'],
            'contacts.*.name' => ['required', 'string', 'max:120'],
            'contacts.*.relationship' => ['required', 'string', 'max:100'],
            'contacts.*.phone' => ['required', 'string', 'max:32'],
            'contacts.*.email' => ['sometimes', 'nullable', 'email', 'max:255'],
            'contacts.*.is_primary' => ['sometimes', 'boolean'],
        ]);

        $contacts = $action->execute($user, $validated['contacts']);

        return $this->success($contacts, [], 201);
    }

    public function update(Request $request, EmergencyContact $contact, UpdateEmergencyContactsAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        if ($contact->user_id !== $user->id) {
            abort(403, 'This emergency contact does not belong to you.');
        }

        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:120'],
            'relationship' => ['sometimes', 'string', 'max:100'],
            'phone' => ['sometimes', 'string', 'max:32'],
            'email' => ['sometimes', 'nullable', 'email', 'max:255'],
            'is_primary' => ['sometimes', 'boolean'],
        ]);

        $contact->update($validated);

        return $this->success([
            'id' => $contact->id,
            'name' => $contact->name,
            'relationship' => $contact->relationship,
            'phone' => $contact->phone,
            'email' => $contact->email,
            'is_primary' => (bool) $contact->is_primary,
            'created_at' => $contact->created_at->toIso8601String(),
            'updated_at' => $contact->updated_at->toIso8601String(),
        ]);
    }

    public function destroy(Request $request, EmergencyContact $contact, UpdateEmergencyContactsAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $action->delete($user, $contact->id);

        return $this->success([
            'message' => 'Emergency contact deleted successfully.',
        ]);
    }
}
