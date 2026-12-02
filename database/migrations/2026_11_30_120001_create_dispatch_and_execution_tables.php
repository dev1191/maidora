<?php

use App\Enums\AssignmentType;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('worker_profiles', function (Blueprint $table): void {
            $table->decimal('current_latitude', 10, 7)->nullable()->after('last_online_at');
            $table->decimal('current_longitude', 10, 7)->nullable()->after('current_latitude');
            $table->unsignedInteger('location_accuracy_m')->nullable()->after('current_longitude');
            $table->timestamp('location_updated_at')->nullable()->after('location_accuracy_m');
        });

        Schema::create('booking_assignments', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('booking_id')->constrained('bookings')->cascadeOnDelete();
            $table->foreignId('worker_id')->constrained('worker_profiles')->restrictOnDelete();
            $table->string('status', 32);
            $table->unsignedSmallInteger('offer_round')->default(1);
            $table->string('offer_token', 64)->unique();
            $table->timestamp('offered_at');
            $table->timestamp('expires_at');
            $table->timestamp('responded_at')->nullable();
            $table->timestamp('assigned_at')->nullable();
            $table->string('rejection_reason')->nullable();
            $table->unsignedInteger('distance_meters')->nullable();
            $table->decimal('ranking_score', 6, 4)->nullable();
            $table->string('assignment_type', 32)->default(AssignmentType::Automatic->value);
            $table->foreignId('assigned_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('override_reason')->nullable();
            $table->timestamps();

            $table->index(['booking_id', 'status']);
            $table->index(['worker_id', 'status']);
            $table->index(['status', 'expires_at']);
        });

        Schema::create('service_executions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('booking_id')->unique()->constrained('bookings')->cascadeOnDelete();
            $table->foreignId('worker_id')->constrained('worker_profiles')->restrictOnDelete();
            $table->timestamp('arrival_at')->nullable();
            $table->timestamp('start_at')->nullable();
            $table->timestamp('finish_at')->nullable();
            $table->string('arrival_verification_method', 32)->nullable();
            $table->timestamp('customer_pin_verified_at')->nullable();
            $table->json('checklist_snapshot')->nullable();
            $table->json('proof_paths')->nullable();
            $table->timestamps();
        });

        Schema::create('worker_availability_rules', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('worker_id')->constrained('worker_profiles')->cascadeOnDelete();
            $table->unsignedTinyInteger('weekday');
            $table->time('start_time');
            $table->time('end_time');
            $table->string('timezone', 64)->default('Asia/Kathmandu');
            $table->boolean('active')->default(true);
            $table->timestamps();

            $table->index(['worker_id', 'weekday', 'active']);
        });

        Schema::create('worker_shift_blocks', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('worker_id')->constrained('worker_profiles')->cascadeOnDelete();
            $table->timestamp('start_at');
            $table->timestamp('end_at');
            $table->string('block_type', 32);
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->index(['worker_id', 'start_at', 'end_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('worker_shift_blocks');
        Schema::dropIfExists('worker_availability_rules');
        Schema::dropIfExists('service_executions');
        Schema::dropIfExists('booking_assignments');

        Schema::table('worker_profiles', function (Blueprint $table): void {
            $table->dropColumn([
                'current_latitude',
                'current_longitude',
                'location_accuracy_m',
                'location_updated_at',
            ]);
        });
    }
};
