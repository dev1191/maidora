<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminNotificationController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('dashboard.view');

        $notifications = $request->user()->notifications()
            ->latest('created_at')
            ->paginate(20)
            ->withQueryString()
            ->through(fn ($notification): array => [
                'id' => $notification->id,
                'type' => $notification->type,
                'data' => $notification->data,
                'read_at' => format_datetime($notification->read_at),
                'created_at' => format_datetime($notification->created_at),
            ]);

        return Inertia::render('admin/notifications/index', [
            'notifications' => $notifications,
        ]);
    }

    public function markRead(Request $request, string $id): RedirectResponse
    {
        $notification = $request->user()?->notifications()->whereKey($id)->first();
        $notification?->markAsRead();

        return back();
    }

    public function markAllRead(Request $request): RedirectResponse
    {
        $request->user()?->unreadNotifications->markAsRead();

        return back();
    }

    public function clearAll(Request $request): RedirectResponse
    {
        $request->user()?->notifications()->delete();

        return back();
    }
}
