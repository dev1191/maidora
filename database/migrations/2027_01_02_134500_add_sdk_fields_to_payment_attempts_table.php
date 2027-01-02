<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('payment_attempts', function (Blueprint $table): void {
            if (! Schema::hasColumn('payment_attempts', 'mode')) {
                $table->string('mode', 16)->default('web')->after('status');
            }
            if (! Schema::hasColumn('payment_attempts', 'failure_code')) {
                $table->string('failure_code', 100)->nullable()->after('error_message');
            }
            if (! Schema::hasColumn('payment_attempts', 'failure_reason')) {
                $table->string('failure_reason', 255)->nullable()->after('failure_code');
            }
            if (! Schema::hasColumn('payment_attempts', 'failed_at')) {
                $table->timestamp('failed_at')->nullable()->after('failure_reason');
            }
        });
    }

    public function down(): void
    {
        Schema::table('payment_attempts', function (Blueprint $table): void {
            foreach (['mode', 'failure_code', 'failure_reason', 'failed_at'] as $column) {
                if (Schema::hasColumn('payment_attempts', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};
