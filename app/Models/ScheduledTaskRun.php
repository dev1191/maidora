<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ScheduledTaskRun extends Model
{
    /**
     * @var list<string>
     */
    protected $fillable = [
        'task_name',
        'expression',
        'status',
        'triggered_by',
        'started_at',
        'finished_at',
        'duration_ms',
        'output',
        'error',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'started_at' => 'datetime',
            'finished_at' => 'datetime',
            'duration_ms' => 'integer',
        ];
    }
}
