<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Domain\Identity\Support\PermissionCatalog;
use App\Http\Controllers\Controller;
use App\Models\ScheduledTaskRun;
use Cron\CronExpression;
use Illuminate\Console\Scheduling\Event as ScheduledEvent;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class AdminScheduleController extends Controller
{
    public function index(Request $request, Schedule $schedule): Response
    {
        abort_unless($request->user()?->hasRole(PermissionCatalog::ROLE_SUPER_ADMIN), 403);

        $timezone = default_timezone();
        $events = collect($schedule->events());

        $latestRuns = ScheduledTaskRun::query()
            ->whereIn('id', function ($query): void {
                $query->selectRaw('MAX(id)')
                    ->from('scheduled_task_runs')
                    ->groupBy('task_name');
            })
            ->get()
            ->keyBy('task_name');

        $tasks = $events->map(function (ScheduledEvent $event) use ($latestRuns, $timezone): array {
            $name = self::resolveTaskName($event);
            $command = self::extractCommand($event);
            $nextDue = null;

            try {
                $cron = new CronExpression($event->expression);
                $nextDue = format_datetime(
                    $cron->getNextRunDate(now($timezone))->format('Y-m-d H:i:s'),
                    timezone: $timezone,
                );
            } catch (Throwable) {
                $nextDue = null;
            }

            /** @var ScheduledTaskRun|null $lastRun */
            $lastRun = $latestRuns->get($name);

            return [
                'name' => $name,
                'command' => $command,
                'expression' => $event->expression,
                'next_due_at' => $nextDue,
                'can_run' => $command !== null,
                'last_run' => $lastRun !== null ? [
                    'id' => $lastRun->id,
                    'status' => $lastRun->status,
                    'triggered_by' => $lastRun->triggered_by,
                    'started_at' => format_datetime($lastRun->started_at),
                    'finished_at' => format_datetime($lastRun->finished_at),
                    'duration_ms' => $lastRun->duration_ms,
                    'output' => $lastRun->output,
                    'error' => $lastRun->error,
                ] : null,
            ];
        })->values()->all();

        $recentRuns = ScheduledTaskRun::query()
            ->orderByDesc('id')
            ->limit(30)
            ->get()
            ->map(fn (ScheduledTaskRun $run): array => [
                'id' => $run->id,
                'task_name' => $run->task_name,
                'expression' => $run->expression,
                'status' => $run->status,
                'triggered_by' => $run->triggered_by,
                'started_at' => format_datetime($run->started_at),
                'finished_at' => format_datetime($run->finished_at),
                'duration_ms' => $run->duration_ms,
                'output' => $run->output,
                'error' => $run->error,
            ])
            ->values()
            ->all();

        return Inertia::render('admin/schedules/index', [
            'timezone' => $timezone,
            'tasks' => $tasks,
            'recentRuns' => $recentRuns,
            'stats' => [
                'total' => count($tasks),
                'finished' => collect($tasks)->where('last_run.status', 'finished')->count(),
                'failed' => collect($tasks)->where('last_run.status', 'failed')->count(),
                'running' => collect($tasks)->where('last_run.status', 'running')->count(),
            ],
        ]);
    }

    public function run(Request $request, Schedule $schedule): RedirectResponse
    {
        abort_unless($request->user()?->hasRole(PermissionCatalog::ROLE_SUPER_ADMIN), 403);

        $validated = $request->validate([
            'command' => ['required', 'string', 'max:255'],
        ]);

        $targetCommand = trim($validated['command']);
        $allowed = collect($schedule->events())
            ->map(fn (ScheduledEvent $event): ?string => self::extractCommand($event))
            ->filter()
            ->values()
            ->all();

        if (! in_array($targetCommand, $allowed, true)) {
            return back()->with('error', 'Command is not a registered scheduled task.');
        }

        $startedAt = now()->utc();
        $run = ScheduledTaskRun::query()->create([
            'task_name' => $targetCommand,
            'expression' => 'manual',
            'status' => 'running',
            'triggered_by' => 'admin',
            'started_at' => $startedAt,
        ]);

        $startTime = microtime(true);

        try {
            Artisan::call($targetCommand);
            $output = trim(Artisan::output());
            $run->update([
                'status' => 'finished',
                'finished_at' => now()->utc(),
                'duration_ms' => (int) round((microtime(true) - $startTime) * 1000),
                'output' => $output !== '' ? $output : 'Completed with no output.',
            ]);

            return back()->with('success', "Executed '{$targetCommand}' successfully.");
        } catch (Throwable $e) {
            $run->update([
                'status' => 'failed',
                'finished_at' => now()->utc(),
                'duration_ms' => (int) round((microtime(true) - $startTime) * 1000),
                'error' => $e->getMessage(),
            ]);

            return back()->with('error', "Failed to execute '{$targetCommand}': {$e->getMessage()}");
        }
    }

    public static function resolveTaskName(ScheduledEvent $event): string
    {
        $command = self::extractCommand($event);
        if ($command !== null) {
            return $command;
        }

        return $event->description ?: 'closure-task';
    }

    public static function extractCommand(ScheduledEvent $event): ?string
    {
        $command = $event->command;
        if (! is_string($command) || trim($command) === '') {
            return null;
        }

        if (preg_match('/artisan[\'"]?\s+(.+)$/', $command, $matches) === 1) {
            return trim($matches[1]);
        }

        return null;
    }
}
