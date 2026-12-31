<?php

namespace App\Console\Commands;

use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Notification\Actions\SendUserPushAction;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\WorkerApprovalStatus;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class EvaluateWorkerTiersCommand extends Command
{
    protected $signature = 'workers:evaluate-tiers {--dry-run : Preview tier promotions without saving changes}';

    protected $description = 'Evaluate approved workers and automatically promote them to the highest qualifying active compensation plan.';

    public function handle(SendUserPushAction $pushAction): int
    {
        $dryRun = (bool) $this->option('dry-run');

        $plans = WorkerCompensationPlan::query()
            ->where('active', true)
            ->orderByDesc('tier_rank')
            ->orderByDesc('id')
            ->get();

        if ($plans->isEmpty()) {
            $this->warn('No active compensation plans found.');

            return self::SUCCESS;
        }

        $since = now()->subDays(30);
        $today = now()->toDateString();
        $yesterday = now()->subDay()->toDateString();
        $promoted = 0;
        $skippedPinned = 0;

        WorkerProfile::query()
            ->with('user')
            ->where('approval_status', WorkerApprovalStatus::Approved)
            ->chunkById(500, function ($workers) use ($plans, $since, $today, $yesterday, $dryRun, $pushAction, &$promoted, &$skippedPinned): void {
                $workerIds = $workers->pluck('id')->all();

                $completedCounts = DB::table('booking_assignments')
                    ->join('bookings', 'bookings.id', '=', 'booking_assignments.booking_id')
                    ->whereIn('booking_assignments.worker_id', $workerIds)
                    ->whereIn('booking_assignments.status', [
                        BookingAssignmentStatus::Accepted->value,
                        BookingAssignmentStatus::Assigned->value,
                    ])
                    ->where('bookings.status', BookingStatus::Completed->value)
                    ->where('bookings.updated_at', '>=', $since)
                    ->select('booking_assignments.worker_id', DB::raw('COUNT(*) as total'))
                    ->groupBy('booking_assignments.worker_id')
                    ->pluck('total', 'worker_id');

                $activeAssignments = WorkerCompensationPlanAssignment::query()
                    ->whereIn('worker_profile_id', $workerIds)
                    ->whereDate('effective_from', '<=', $today)
                    ->where(function ($q) use ($today): void {
                        $q->whereNull('effective_to')->orWhereDate('effective_to', '>=', $today);
                    })
                    ->get()
                    ->keyBy('worker_profile_id');

                foreach ($workers as $worker) {
                    $current = $activeAssignments->get($worker->id);

                    if ($current !== null && str_contains(strtolower((string) $current->notes), 'pinned')) {
                        $skippedPinned++;

                        continue;
                    }

                    $bookings30d = (int) ($completedCounts[$worker->id] ?? 0);
                    $rating = (float) $worker->rating_average;

                    $targetPlan = $plans->first(function (WorkerCompensationPlan $plan) use ($bookings30d, $rating): bool {
                        $meetsBookings = $plan->min_bookings_30d === null || $bookings30d >= (int) $plan->min_bookings_30d;
                        $meetsRating = $plan->min_rating === null || $rating >= (float) $plan->min_rating;

                        return $meetsBookings && $meetsRating;
                    });

                    if ($targetPlan === null || $current?->compensation_plan_id === $targetPlan->id) {
                        continue;
                    }

                    $promoted++;

                    if ($dryRun) {
                        $this->line("[DRY RUN] Worker #{$worker->id} ({$worker->display_name}): {$bookings30d} jobs, ★{$rating} → {$targetPlan->name}");

                        continue;
                    }

                    DB::transaction(function () use ($current, $worker, $targetPlan, $today, $yesterday): void {
                        if ($current !== null) {
                            $current->update(['effective_to' => $yesterday]);
                        }

                        WorkerCompensationPlanAssignment::query()->create([
                            'worker_profile_id' => $worker->id,
                            'compensation_plan_id' => $targetPlan->id,
                            'effective_from' => $today,
                            'notes' => "Auto-promoted to {$targetPlan->name}",
                        ]);
                    });

                    if ($worker->user !== null) {
                        try {
                            $pushAction->execute(
                                user: $worker->user,
                                eventType: 'worker_tier_promoted',
                                title: "You're now on {$targetPlan->name}!",
                                body: $targetPlan->description ?: "Congrats! You unlocked {$targetPlan->name} tier benefits.",
                                data: [
                                    'type' => 'worker_tier_promoted',
                                    'plan_id' => (string) $targetPlan->id,
                                    'plan_name' => $targetPlan->name,
                                ],
                            );
                        } catch (\Throwable) {
                            // Never stop tier evaluation if one push fails.
                        }
                    }
                }
            });

        $this->info(($dryRun ? '[DRY RUN] ' : '')."Promoted: {$promoted} | Skipped (pinned): {$skippedPinned}");

        return self::SUCCESS;
    }
}
