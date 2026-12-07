<?php

use App\Enums\WorkerOnboardingStage;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('worker_profiles', function (Blueprint $table) {
            $table->string('onboarding_stage', 32)->default(WorkerOnboardingStage::Applied->value)->after('approval_status');
            $table->timestamp('onboarding_started_at')->nullable()->after('onboarding_stage');
            $table->timestamp('onboarding_completed_at')->nullable()->after('onboarding_started_at');
            $table->timestamp('activated_at')->nullable()->after('onboarding_completed_at');
            $table->timestamp('probation_ends_at')->nullable()->after('activated_at');
            $table->foreignId('recruited_by')->nullable()->after('probation_ends_at')->constrained('users')->nullOnDelete();
            $table->string('source', 32)->nullable()->after('recruited_by');
        });

        Schema::create('worker_onboarding_events', function (Blueprint $table) {
            $table->id();
            $table->foreignId('worker_id')->constrained('worker_profiles')->cascadeOnDelete();
            $table->string('from_stage', 32)->nullable();
            $table->string('to_stage', 32);
            $table->string('actor_type', 64)->nullable();
            $table->unsignedBigInteger('actor_id')->nullable();
            $table->string('reason_code', 64)->nullable();
            $table->text('notes')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('worker_onboarding_events');

        Schema::table('worker_profiles', function (Blueprint $table) {
            $table->dropConstrainedForeignId('recruited_by');
            $table->dropColumn([
                'onboarding_stage',
                'onboarding_started_at',
                'onboarding_completed_at',
                'activated_at',
                'probation_ends_at',
                'source',
            ]);
        });
    }
};
