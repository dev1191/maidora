<?php

declare(strict_types=1);

namespace App\Domain\Notification\Services;

use App\Domain\Notification\Models\NotificationTemplate;
use App\Jobs\DispatchTemplateBroadcastJob;
use App\Jobs\SendTemplatedNotificationJob;
use App\Models\User;
use Illuminate\Support\Collection;

class AdminNotificationTemplateService
{
    /**
     * @return Collection<int, array{id: int, key: string, name: string, channel: string, subject: string|null, body: string, variables: array<int, string>, is_active: bool, updated_at: string|null}>
     */
    public function list(string $search, string $channel): Collection
    {
        return NotificationTemplate::query()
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
                'updated_at' => format_datetime($template->updated_at),
            ]);
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function create(array $validated): NotificationTemplate
    {
        return NotificationTemplate::query()->create([
            'key' => $validated['key'],
            'name' => $validated['name'],
            'channel' => $validated['channel'],
            'subject' => $validated['subject'] ?? null,
            'body' => $validated['body'],
            'variables' => $validated['variables'] ?? [],
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ]);
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function update(NotificationTemplate $template, array $validated): NotificationTemplate
    {
        $template->update([
            'key' => $validated['key'],
            'name' => $validated['name'],
            'channel' => $validated['channel'],
            'subject' => $validated['subject'] ?? null,
            'body' => $validated['body'],
            'variables' => $validated['variables'] ?? [],
            'is_active' => (bool) ($validated['is_active'] ?? $template->is_active),
        ]);

        return $template->refresh();
    }

    public function toggle(NotificationTemplate $template): void
    {
        $template->update(['is_active' => ! $template->is_active]);
    }

    public function delete(NotificationTemplate $template): void
    {
        $template->delete();
    }

    public function sendTest(NotificationTemplate $template, User $sender, ?int $targetUserId = null): void
    {
        SendTemplatedNotificationJob::dispatch(
            userId: $targetUserId ?: $sender->id,
            templateKey: $template->key,
            data: [
                'name' => $sender->name,
                'booking_number' => 'BK-TEST-001',
            ],
        );
    }

    public function broadcast(NotificationTemplate $template): void
    {
        DispatchTemplateBroadcastJob::dispatch(
            templateKey: $template->key,
            channel: (string) $template->channel,
        );
    }
}
