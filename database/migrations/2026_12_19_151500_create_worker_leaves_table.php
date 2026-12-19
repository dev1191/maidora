<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('worker_leaves', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('worker_profile_id')->constrained('worker_profiles')->cascadeOnDelete();
            $table->date('leave_date');
            $table->string('reason', 255)->nullable();
            $table->string('status', 30)->default('approved');
            $table->timestamps();

            $table->unique(['worker_profile_id', 'leave_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('worker_leaves');
    }
};
