<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Notification\Models\NotificationTemplate;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveNotificationTemplateRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminNotificationTemplateController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()?->can('settings.manage'), 403);

        $search = trim((string) $request->query('search', ''));
        $channel = trim((string) $request->query('channel', ''));

        $templates = NotificationTemplate::query()
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($sub) use ($search): void {
                    $sub->where('key', 'like', "%{$search}%")
                        ->orWhere('name', 'like', "%{$search}%")
                        ->orWhere('subject', 'like', "%{$search}%");
                });
            })
            ->when($channel !== '', fn ($query) => $query->where('channel', $channel))
            ->orderBy('channel')
            ->orderBy('key')
            ->get()
            ->map(fn (NotificationTemplate $template): array => [
                'id' => $template->id,
                'key' => $template->key,
                'name' => $template->name,
                'channel' => $template->channel,
                'subject' => $template->subject,
                'body' => $template->body,
                'variables' => $template->variables ?? [],
                'is_active' => (bool) $template->is_active,
                'updated_at' => $template->updated_at?->toIso8601String(),
            ]);

        return Inertia::render('admin/notification-templates/index', [
            'templates' => $templates,
            'filters' => [
                'search' => $search,
                'channel' => $channel,
            ],
            'channels' => ['email', 'push', 'sms', 'in_app'],
        ]);
    }

    public function store(SaveNotificationTemplateRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        NotificationTemplate::query()->create([
            'key' => $validated['key'],
            'name' => $validated['name'],
            'channel' => $validated['channel'],
            'subject' => $validated['subject'] ?? null,
            'body' => $validated['body'],
            'variables' => $validated['variables'] ?? [],
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ]);

        return back()->with('success', 'Notification template created.');
    }

    public function update(
        SaveNotificationTemplateRequest $request,
        NotificationTemplate $notificationTemplate,
    ): RedirectResponse {
        $validated = $request->validated();

        $notificationTemplate->update([
            'key' => $validated['key'],
            'name' => $validated['name'],
            'channel' => $validated['channel'],
            'subject' => $validated['subject'] ?? null,
            'body' => $validated['body'],
            'variables' => $validated['variables'] ?? [],
            'is_active' => (bool) ($validated['is_active'] ?? $notificationTemplate->is_active),
        ]);

        return back()->with('success', 'Notification template updated.');
    }

    public function toggle(Request $request, NotificationTemplate $notificationTemplate): RedirectResponse
    {
        abort_unless($request->user()?->can('settings.manage'), 403);

        $notificationTemplate->update([
            'is_active' => ! $notificationTemplate->is_active,
        ]);

        return back()->with('success', 'Template status updated.');
    }

    public function destroy(Request $request, NotificationTemplate $notificationTemplate): RedirectResponse
    {
        abort_unless($request->user()?->can('settings.manage'), 403);

        $notificationTemplate->delete();

        return back()->with('success', 'Notification template deleted.');
    }
}
