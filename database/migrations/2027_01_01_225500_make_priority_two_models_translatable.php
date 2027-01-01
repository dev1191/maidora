<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * @var array<string, array<int, string>>
     */
    private array $targets = [
        'worker_compensation_plans' => ['name', 'description'],
        'worker_document_types' => ['name', 'description'],
        'notification_templates' => ['subject', 'body'],
    ];

    public function up(): void
    {
        foreach ($this->targets as $table => $columns) {
            if (! Schema::hasTable($table)) {
                continue;
            }

            $existingColumns = array_values(array_filter(
                $columns,
                fn (string $col): bool => Schema::hasColumn($table, $col),
            ));

            if ($existingColumns === []) {
                continue;
            }

            DB::table($table)->orderBy('id')->chunkById(200, function ($rows) use ($table, $existingColumns): void {
                foreach ($rows as $row) {
                    $updates = [];
                    foreach ($existingColumns as $col) {
                        $val = $row->{$col};
                        if ($val === null || $val === '') {
                            continue;
                        }
                        $trimmed = trim((string) $val);
                        if (! json_validate($trimmed) || ! is_array(json_decode($trimmed, true))) {
                            $updates[$col] = json_encode(['en' => (string) $val], JSON_UNESCAPED_UNICODE);
                        }
                    }
                    if ($updates !== []) {
                        DB::table($table)->where('id', $row->id)->update($updates);
                    }
                }
            });

            Schema::table($table, function (Blueprint $blueprint) use ($existingColumns): void {
                foreach ($existingColumns as $col) {
                    $blueprint->json($col)->nullable()->change();
                }
            });
        }
    }

    public function down(): void
    {
        foreach ($this->targets as $table => $columns) {
            if (! Schema::hasTable($table)) {
                continue;
            }

            $existingColumns = array_values(array_filter(
                $columns,
                fn (string $col): bool => Schema::hasColumn($table, $col),
            ));

            if ($existingColumns === []) {
                continue;
            }

            DB::table($table)->orderBy('id')->chunkById(200, function ($rows) use ($table, $existingColumns): void {
                foreach ($rows as $row) {
                    $updates = [];
                    foreach ($existingColumns as $col) {
                        $val = $row->{$col};
                        if ($val === null || $val === '') {
                            continue;
                        }
                        $decoded = json_decode((string) $val, true);
                        if (is_array($decoded)) {
                            $updates[$col] = (string) ($decoded['en'] ?? reset($decoded) ?: '');
                        }
                    }
                    if ($updates !== []) {
                        DB::table($table)->where('id', $row->id)->update($updates);
                    }
                }
            });

            Schema::table($table, function (Blueprint $blueprint) use ($existingColumns): void {
                foreach ($existingColumns as $col) {
                    $blueprint->text($col)->nullable()->change();
                }
            });
        }
    }
};
