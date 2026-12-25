<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Customer\Actions\UpdateEmergencyContactsAction;
use App\Domain\Customer\Models\EmergencyContact;
use App\Http\Requests\Api\V1\StoreEmergencyContactRequest;
use App\Http\Requests\Api\V1\UpdateEmergencyContactRequest;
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

    public function store(StoreEmergencyContactRequest $request, UpdateEmergencyContactsAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $validated = $request->validated();

        $existingCount = $user->emergencyContacts()->count();
        if ($existingCount >= 5) {
            return $this->error('Maximum 5 emergency contacts allowed.', status: 422);
        }

        $contacts = $action->execute($user, [$validated]);

        return $this->success($contacts[0], [], 201);
    }

    public function update(UpdateEmergencyContactRequest $request, EmergencyContact $contact, UpdateEmergencyContactsAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        if ($contact->user_id !== $user->id) {
            abort(403, 'This emergency contact does not belong to you.');
        }

        $validated = $request->validated();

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
