<?php

namespace App\Domain\Dispatch\Actions;

use App\Domain\Worker\Models\WorkerProfile;
use Illuminate\Support\Collection;

class RankCandidatesAction
{
    /**
     * @param  Collection<int, array{worker: WorkerProfile, distance_meters: int}>  $candidates
     * @return Collection<int, array{worker: WorkerProfile, distance_meters: int, score: float}>
     */
    public function execute(Collection $candidates, float $maxRadiusKm = 6.0): Collection
    {
        $maxMeters = max(1000.0, $maxRadiusKm * 1000.0);

        return $candidates->map(function (array $candidate) use ($maxMeters): array {
            /** @var WorkerProfile $worker */
            $worker = $candidate['worker'];
            $distanceMeters = $candidate['distance_meters'];

            $proximityScore = max(0.0, 1.0 - ($distanceMeters / $maxMeters));
            $ratingScore = ((float) $worker->rating_average) > 0
                ? min(1.0, ((float) $worker->rating_average) / 5.0)
                : 0.80;
            $reliabilityScore = 0.85;
            $acceptanceScore = 0.85;
            $recentCount = (int) ($worker->getAttribute('recent_assigned_count') ?? 0);
            $fairnessScore = max(0.2, 1.0 - ($recentCount * 0.15));

            $score = round(
                (0.40 * $proximityScore)
                + (0.20 * $reliabilityScore)
                + (0.15 * $ratingScore)
                + (0.15 * $acceptanceScore)
                + (0.10 * $fairnessScore),
                4,
            );

            return [
                'worker' => $worker,
                'distance_meters' => $distanceMeters,
                'score' => $score,
            ];
        })->sortByDesc('score')->values();
    }
}
