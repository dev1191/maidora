<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('worker_profiles', function (Blueprint $table): void {
            $table->boolean('instant_enabled')->default(false)->after('attendance_rules_accepted_at');
        });
    }

    public function down(): void
    {
        Schema::table('worker_profiles', function (Blueprint $table): void {
            $table->dropColumn('instant_enabled');
        });
    }
};
