<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('user_addresses', function (Blueprint $table): void {
            $table->json('home_profile')->nullable();
        });

        Schema::table('worker_profiles', function (Blueprint $table): void {
            $table->json('working_hours')->nullable()->after('availability_status');
            $table->string('lunch_start', 5)->nullable()->after('working_hours');
            $table->string('lunch_end', 5)->nullable()->after('lunch_start');
            $table->timestamp('attendance_rules_accepted_at')->nullable()->after('lunch_end');
        });

        Schema::table('worker_shifts', function (Blueprint $table): void {
            $table->unsignedSmallInteger('delay_minutes')->nullable()->after('status');
            $table->string('delay_reason', 255)->nullable()->after('delay_minutes');
            $table->string('appeal_reason', 500)->nullable()->after('delay_reason');
            $table->string('appeal_status', 30)->nullable()->after('appeal_reason');
        });
    }

    public function down(): void
    {
        Schema::table('user_addresses', function (Blueprint $table): void {
            $table->dropColumn('home_profile');
        });

        Schema::table('worker_profiles', function (Blueprint $table): void {
            $table->dropColumn(['working_hours', 'lunch_start', 'lunch_end', 'attendance_rules_accepted_at']);
        });

        Schema::table('worker_shifts', function (Blueprint $table): void {
            $table->dropColumn(['delay_minutes', 'delay_reason', 'appeal_reason', 'appeal_status']);
        });
    }
};
