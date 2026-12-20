<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Booking\Models\Booking;
use App\Domain\Identity\Actions\CreateStaffUserAction;
use App\Domain\Identity\Actions\UpdateStaffUserAction;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Role;

class AdminStaffController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('staff.manage');

        $search = trim((string) $request->string('search'));
        $roleFilter = trim((string) $request->string('role'));
        $statusFilter = trim((string) $request->string('status'));

        $staff = User::query()
            ->whereHas('roles')
            ->with('roles:id,name')
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($sub) use ($search): void {
                    $sub->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%");
                });
            })
            ->when($roleFilter !== '', function ($query) use ($roleFilter): void {
                $query->role($roleFilter);
            })
            ->when($statusFilter !== '', function ($query) use ($statusFilter): void {
                $query->where('status', $statusFilter);
            })
            ->latest('id')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (User $user): array => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => demo_mask_email($user->email),
                'phone' => demo_mask_phone($user->phone),
                'status' => $user->status->value,
                'roles' => $user->roles->pluck('name')->values()->all(),
                'created_at' => $user->created_at?->toDateString(),
            ]);

        return Inertia::render('admin/staff/index', [
            'staff' => $staff,
            'roles' => Role::query()->orderBy('name')->pluck('name')->values()->all(),
            'filters' => [
                'search' => $search,
                'role' => $roleFilter,
                'status' => $statusFilter,
            ],
        ]);
    }

    public function store(Request $request, CreateStaffUserAction $action): RedirectResponse
    {
        Gate::authorize('staff.manage');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')],
            'phone' => ['nullable', 'string', 'max:32', Rule::unique('users', 'phone')],
            'password' => ['required', 'string', Password::defaults()],
            'role' => ['required', 'string', Rule::in(array_keys(PermissionCatalog::roleMatrix()))],
        ]);

        /** @var User $actor */
        $actor = $request->user();

        $action->execute([
            'name' => (string) $validated['name'],
            'email' => (string) $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'password' => (string) $validated['password'],
            'role' => (string) $validated['role'],
        ], $actor);

        return back()->with('success', 'Staff member created successfully.');
    }

    public function update(Request $request, User $staff, UpdateStaffUserAction $action): RedirectResponse
    {
        Gate::authorize('staff.manage');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'role' => ['required', 'string', Rule::in(array_keys(PermissionCatalog::roleMatrix()))],
            'status' => ['required', Rule::in([UserStatus::Active->value, UserStatus::Blocked->value])],
        ]);

        /** @var User $actor */
        $actor = $request->user();

        $action->execute($staff, [
            'name' => (string) $validated['name'],
            'role' => (string) $validated['role'],
            'status' => UserStatus::from((string) $validated['status']),
        ], $actor);

        return back()->with('success', 'Staff member updated.');
    }

    public function destroy(Request $request, User $staff): RedirectResponse
    {
        Gate::authorize('staff.manage');

        /** @var User $actor */
        $actor = $request->user();

        // Prevent self-deletion
        if ($staff->id === $actor->id) {
            return back()->with('error', 'You cannot delete your own account.');
        }

        // Prevent deletion if staff has associated bookings
        $bookingCount = Booking::query()
            ->where('customer_id', $staff->id)
            ->count();

        if ($bookingCount > 0) {
            return back()->with('error', "Cannot delete staff [{$staff->name}] - they have {$bookingCount} associated bookings.");
        }

        $staff->delete();

        return back()->with('success', "Deleted staff [{$staff->name}].");
    }
}
