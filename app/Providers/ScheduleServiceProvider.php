<?php

declare(strict_types=1);

namespace App\Providers;

use App\Http\Controllers\Admin\AdminScheduleController;
use App\Models\ScheduledTaskRun;
use Illuminate\Console\Events\ScheduledTaskFailed;
use Illuminate\Console\Events\ScheduledTaskFinished;
use Illuminate\Console\Events\ScheduledTaskStarting;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\ServiceProvider;
use Throwable;

class ScheduleServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        Event::listen(ScheduledTaskStarting::class, function (ScheduledTaskStarting $event): void {
            try {
                ScheduledTaskRun::query()->create([
                    'task_name' => AdminScheduleController::resolveTaskName($event->task),
                    'expression' => $event->task->expression,
                    'status' => 'running',
                    'triggered_by' => 'schedule',
                    'started_at' => now()->utc(),
                ]);
            } catch (Throwable) {
                // Ignore if scheduled_task_runs table is not migrated yet.
            }
        });

        Event::listen(ScheduledTaskFinished::class, function (ScheduledTaskFinished $event): void {
            try {
                $name = AdminScheduleController::resolveTaskName($event->task);
                $run = ScheduledTaskRun::query()
                    ->where('task_name', $name)
                    ->where('status', 'running')
                    ->where('triggered_by', 'schedule')
                    ->latest('id')
                    ->first();

                if ($run !== null) {
                    $run->update([
                        'status' => 'finished',
                        'finished_at' => now()->utc(),
                        'duration_ms' => (int) round($event->runtime * 1000),
                    ]);
                }
            } catch (Throwable) {
                // Ignore if scheduled_task_runs table is not migrated yet.
            }
        });

        Event::listen(ScheduledTaskFailed::class, function (ScheduledTaskFailed $event): void {
            try {
                $name = AdminScheduleController::resolveTaskName($event->task);
                $run = ScheduledTaskRun::query()
                    ->where('task_name', $name)
                    ->where('status', 'running')
                    ->where('triggered_by', 'schedule')
                    ->latest('id')
                    ->first();

                if ($run !== null) {
                    $run->update([
                        'status' => 'failed',
                        'finished_at' => now()->utc(),
                        'error' => $event->exception->getMessage(),
                    ]);
                } else {
                    ScheduledTaskRun::query()->create([
                        'task_name' => $name,
                        'expression' => $event->task->expression,
                        'status' => 'failed',
                        'triggered_by' => 'schedule',
                        'started_at' => now()->utc(),
                        'finished_at' => now()->utc(),
                        'error' => $event->exception->getMessage(),
                    ]);
                }
            } catch (Throwable) {
                // Ignore if scheduled_task_runs table is not migrated yet.
            }
        });
    }
}
