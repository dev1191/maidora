<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Identity\Actions\CreateStaffUserAction;
use App\Domain\Identity\Actions\DeleteStaffUserAction;
use App\Domain\Identity\Actions\UpdateStaffUserAction;
use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreStaffUserRequest;
use App\Http\Requests\Admin\UpdateStaffUserRequest;
use App\Models\User;
use App\Queries\StaffListQuery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use RuntimeException;
use Spatie\Permission\Models\Role;

class AdminStaffController extends Controller
{
    public function index(Request $request, StaffListQuery $query): Response
    {
        Gate::authorize('staff.manage');

        return Inertia::render('admin/staff/index', [
            'staff' => $query->paginate($request, 15),
            'roles' => Role::query()->orderBy('name')->pluck('name')->values()->all(),
            'filters' => $query->filters($request, ['search', 'role', 'status']),
        ]);
    }

    public function store(StoreStaffUserRequest $request, CreateStaffUserAction $action): RedirectResponse
    {
        $validated = $request->validated();

        /** @var User $actor */
        $actor = $request->user();

        $action->execute([
            'name' => (string) $validated['name'],
            'email' => (string) $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'password' => (string) $validated['password'],
            'role' => (string) $validated['role'],
        ], $actor);

        return back()->with('success', __('messages.staff.created'));
    }

    public function update(UpdateStaffUserRequest $request, User $staff, UpdateStaffUserAction $action): RedirectResponse
    {
        $validated = $request->validated();

        /** @var User $actor */
        $actor = $request->user();

        $action->execute($staff, [
            'name' => (string) $validated['name'],
            'role' => (string) $validated['role'],
            'status' => UserStatus::from((string) $validated['status']),
        ], $actor);

        return back()->with('success', __('messages.staff.updated'));
    }

    public function destroy(Request $request, User $staff, DeleteStaffUserAction $action): RedirectResponse
    {
        Gate::authorize('staff.manage');

        /** @var User $actor */
        $actor = $request->user();

        try {
            $action->execute($staff, $actor);
        } catch (RuntimeException $e) {
            return back()->with('error', $e->getMessage());
        }

        return back()->with('success', __('messages.staff.deleted', ['name' => $staff->name]));
    }
}
