<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Identity\Support\PermissionCatalog;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Role;

class AdminRoleController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('roles.manage');

        $roles = Role::query()
            ->with('permissions:id,name')
            ->orderBy('name')
            ->get()
            ->map(fn (Role $role): array => [
                'id' => $role->id,
                'name' => $role->name,
                'permissions' => $role->permissions->pluck('name')->values()->all(),
                'users_count' => $role->users()->count(),
            ]);

        return Inertia::render('admin/staff/roles', [
            'roles' => $roles,
            'allPermissions' => PermissionCatalog::allPermissions(),
        ]);
    }

    public function update(Request $request, Role $role): RedirectResponse
    {
        Gate::authorize('roles.manage');

        $validated = $request->validate([
            'permissions' => ['required', 'array'],
            'permissions.*' => ['string', Rule::in(PermissionCatalog::allPermissions())],
        ]);

        /** @var list<string> $permissions */
        $permissions = array_values(array_unique($validated['permissions']));

        if ($role->name === PermissionCatalog::ROLE_SUPER_ADMIN) {
            $permissions = array_values(array_unique([
                ...$permissions,
                'admin.access',
                'roles.manage',
                'staff.manage',
            ]));
        }

        $before = $role->permissions()->pluck('name')->values()->all();
        $role->syncPermissions($permissions);

        activity('roles')
            ->causedBy($request->user())
            ->performedOn($role)
            ->withProperties([
                'before' => $before,
                'after' => $permissions,
            ])
            ->log("Updated permissions for role [{$role->name}]");

        return back()->with('success', __('messages.role.permissions_updated', ['name' => $role->name]));
    }
}
