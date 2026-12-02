<?php

use App\Enums\OtpChallengeStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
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
        Schema::create('customer_profiles', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->string('display_name')->nullable();
            $table->json('preferences')->nullable();
            $table->timestamps();
        });

        Schema::create('worker_profiles', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->string('worker_code', 32)->unique();
            $table->string('display_name');
            $table->string('approval_status', 32)->default(WorkerApprovalStatus::Pending->value)->index();
            $table->string('availability_status', 32)->default(WorkerAvailabilityStatus::Offline->value)->index();
            $table->decimal('rating_average', 3, 2)->default(0);
            $table->unsignedInteger('rating_count')->default(0);
            $table->unsignedBigInteger('home_zone_id')->nullable()->index();
            $table->timestamp('last_online_at')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();
        });

        Schema::create('user_addresses', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('label', 64);
            $table->text('address_text');
            $table->decimal('latitude', 10, 7);
            $table->decimal('longitude', 10, 7);
            $table->string('place_id')->nullable();
            $table->unsignedBigInteger('zone_id')->nullable()->index();
            $table->text('instructions')->nullable();
            $table->boolean('is_default')->default(false);
            $table->timestamps();

            $table->index(['user_id', 'is_default']);
        });

        Schema::create('otp_challenges', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('phone', 32);
            $table->string('purpose', 32);
            $table->string('code_hash');
            $table->timestamp('expires_at');
            $table->timestamp('consumed_at')->nullable();
            $table->unsignedSmallInteger('attempt_count')->default(0);
            $table->unsignedSmallInteger('max_attempts')->default(5);
            $table->string('provider', 64);
            $table->string('provider_reference')->nullable();
            $table->string('status', 32)->default(OtpChallengeStatus::Pending->value);
            $table->string('ip_address', 45)->nullable();
            $table->timestamp('requested_at');
            $table->timestamps();

            $table->index(['phone', 'purpose', 'status', 'expires_at'], 'otp_challenges_lookup_idx');
        });

        Schema::create('user_devices', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('platform', 16);
            $table->text('push_token');
            $table->string('push_token_hash', 64);
            $table->string('device_id', 128)->nullable();
            $table->string('app_version', 32)->nullable();
            $table->timestamp('last_seen_at')->nullable();
            $table->timestamp('revoked_at')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'revoked_at']);
            $table->unique(['platform', 'push_token_hash']);
        });

        Schema::create('idempotency_records', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('scope', 64);
            $table->string('actor_key', 64);
            $table->string('idempotency_key', 128);
            $table->string('request_hash', 64);
            $table->unsignedSmallInteger('response_status')->nullable();
            $table->json('response_body')->nullable();
            $table->string('resource_type', 128)->nullable();
            $table->unsignedBigInteger('resource_id')->nullable();
            $table->timestamp('expires_at');
            $table->timestamps();

            $table->unique(['scope', 'actor_key', 'idempotency_key'], 'idempotency_scope_actor_key_unique');
            $table->index('expires_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('idempotency_records');
        Schema::dropIfExists('user_devices');
        Schema::dropIfExists('otp_challenges');
        Schema::dropIfExists('user_addresses');
        Schema::dropIfExists('worker_profiles');
        Schema::dropIfExists('customer_profiles');
    }
};
