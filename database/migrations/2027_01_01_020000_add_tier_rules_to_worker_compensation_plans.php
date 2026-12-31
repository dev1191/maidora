<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('worker_compensation_plans', function (Blueprint $table): void {
            if (! Schema::hasColumn('worker_compensation_plans', 'description')) {
                $table->text('description')->nullable()->after('name');
            }
            if (! Schema::hasColumn('worker_compensation_plans', 'tier_rank')) {
                $table->unsignedInteger('tier_rank')->default(0)->after('active');
            }
            if (! Schema::hasColumn('worker_compensation_plans', 'min_bookings_30d')) {
                $table->unsignedInteger('min_bookings_30d')->nullable()->after('tier_rank');
            }
            if (! Schema::hasColumn('worker_compensation_plans', 'min_rating')) {
                $table->decimal('min_rating', 3, 2)->nullable()->after('min_bookings_30d');
            }
        });
    }

    public function down(): void
    {
        Schema::table('worker_compensation_plans', function (Blueprint $table): void {
            $table->dropColumn(['description', 'tier_rank', 'min_bookings_30d', 'min_rating']);
        });
    }
};
