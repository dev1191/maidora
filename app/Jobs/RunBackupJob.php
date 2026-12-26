<?php

declare(strict_types=1);

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Artisan;

class RunBackupJob implements ShouldQueue
{
    use Queueable;

    public int $tries = 1;

    public int $timeout = 600;

    public function __construct(
        public readonly bool $onlyDb = false,
        public readonly bool $onlyFiles = false,
    ) {}

    public function handle(): void
    {
        $options = [];

        if ($this->onlyDb && ! $this->onlyFiles) {
            $options['--only-db'] = true;
        } elseif ($this->onlyFiles && ! $this->onlyDb) {
            $options['--only-files'] = true;
        }

        Artisan::call('backup:run', $options);
    }
}
