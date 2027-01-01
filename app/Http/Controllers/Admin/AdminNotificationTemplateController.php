<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Notification\Models\NotificationTemplate;
use App\Domain\Notification\Services\AdminNotificationTemplateService;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveNotificationTemplateRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminNotificationTemplateController extends Controller
{
    public function __construct(
        private readonly AdminNotificationTemplateService $templateService,
    ) {}

    public function index(Request $request): Response
    {
        abort_unless($request->user()?->can('settings.manage'), 403);

        $search = trim((string) $request->query('search', ''));
        $channel = trim((string) $request->query('channel', ''));

        return Inertia::render('admin/message-templates/index', [
            'templates' => $this->templateService->list($search, $channel),
            'filters' => [
                'search' => $search,
                'channel' => $channel,
            ],
            'channels' => ['email', 'push', 'sms', 'in_app'],
        ]);
    }

    public function store(SaveNotificationTemplateRequest $request): RedirectResponse
    {
        $this->templateService->create($request->validated());

        return back()->with('success', __('messages.notification_template.created'));
    }

    public function update(
        SaveNotificationTemplateRequest $request,
        NotificationTemplate $notificationTemplate,
    ): RedirectResponse {
        $this->templateService->update($notificationTemplate, $request->validated());

        return back()->with('success', __('messages.notification_template.updated'));
    }

    public function toggle(Request $request, NotificationTemplate $notificationTemplate): RedirectResponse
    {
        abort_unless($request->user()?->can('settings.manage'), 403);

        $this->templateService->toggle($notificationTemplate);

        return back()->with('success', __('messages.notification_template.status_updated'));
    }

    public function destroy(Request $request, NotificationTemplate $notificationTemplate): RedirectResponse
    {
        abort_unless($request->user()?->can('settings.manage'), 403);

        $this->templateService->delete($notificationTemplate);

        return back()->with('success', __('messages.notification_template.deleted'));
    }

    public function sendTest(Request $request, NotificationTemplate $notificationTemplate): RedirectResponse
    {
        abort_unless($request->user()?->can('settings.manage'), 403);

        $this->templateService->sendTest(
            $notificationTemplate,
            $request->user(),
            $request->integer('user_id') ?: null,
        );

        return back()->with('success', __('messages.notification_template.test_queued', ['channel' => $notificationTemplate->channel]));
    }

    public function broadcast(Request $request, NotificationTemplate $notificationTemplate): RedirectResponse
    {
        abort_unless($request->user()?->can('settings.manage'), 403);

        $this->templateService->broadcast($notificationTemplate);

        return back()->with('success', __('messages.notification_template.broadcast_queued', ['name' => $notificationTemplate->name]));
    }
}
