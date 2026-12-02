<?php

use App\Enums\LedgerDirection;
use App\Enums\PayoutAccountVerificationStatus;
use App\Enums\PayoutMode;
use App\Enums\PayoutPeriodStatus;
use App\Enums\PayoutSchedule;
use App\Enums\PayoutStatus;
use App\Enums\ShiftStatus;
use App\Enums\WorkerEarningStatus;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('worker_compensation_plans', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->string('name');
            $table->string('pay_model');
            $table->string('currency', 3)->default('NPR');
            $table->unsignedBigInteger('hourly_rate_minor')->default(0);
            $table->unsignedBigInteger('per_booking_flat_minor')->default(0);
            $table->unsignedInteger('per_booking_percent_bps')->default(0);
            $table->unsignedBigInteger('per_shift_flat_minor')->default(0);
            $table->unsignedInteger('overtime_multiplier_bps')->default(10000);
            $table->json('rules')->nullable();
            $table->boolean('active')->default(true);
            $table->timestamps();
        });

        Schema::create('worker_compensation_plan_assignments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('worker_profile_id')->constrained('worker_profiles', 'id', 'wcpa_worker_fk')->cascadeOnDelete();
            $table->foreignId('compensation_plan_id')->constrained('worker_compensation_plans', 'id', 'wcpa_plan_fk')->restrictOnDelete();
            $table->date('effective_from');
            $table->date('effective_to')->nullable();
            $table->foreignId('assigned_by')->nullable()->constrained('users', 'id', 'wcpa_assigned_by_fk')->nullOnDelete();
            $table->string('notes')->nullable();
            $table->timestamps();

            $table->index(['worker_profile_id', 'effective_from', 'effective_to'], 'wcpa_worker_effective_idx');
        });

        Schema::create('worker_shifts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('worker_profile_id')->constrained()->cascadeOnDelete();
            $table->foreignId('zone_id')->nullable()->constrained('service_zones')->nullOnDelete();
            $table->foreignId('compensation_plan_id')->nullable()->constrained('worker_compensation_plans')->nullOnDelete();
            $table->date('shift_date');
            $table->timestamp('scheduled_start_at');
            $table->timestamp('scheduled_end_at');
            $table->timestamp('check_in_at')->nullable();
            $table->timestamp('check_out_at')->nullable();
            $table->decimal('check_in_latitude', 10, 7)->nullable();
            $table->decimal('check_in_longitude', 10, 7)->nullable();
            $table->decimal('check_out_latitude', 10, 7)->nullable();
            $table->decimal('check_out_longitude', 10, 7)->nullable();
            $table->unsignedInteger('eligible_minutes')->default(0);
            $table->string('status')->default(ShiftStatus::Scheduled->value);
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->string('rejection_reason')->nullable();
            $table->json('meta')->nullable();
            $table->timestamps();

            $table->index(['worker_profile_id', 'shift_date']);
            $table->index(['status', 'shift_date']);
        });

        Schema::create('worker_earnings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('worker_profile_id')->constrained()->cascadeOnDelete();
            $table->date('earning_date');
            $table->string('currency', 3);
            $table->unsignedBigInteger('gross_minor')->default(0);
            $table->unsignedBigInteger('reversal_minor')->default(0);
            $table->bigInteger('net_minor')->default(0);
            $table->bigInteger('available_minor')->default(0);
            $table->unsignedBigInteger('reserved_minor')->default(0);
            $table->unsignedBigInteger('paid_minor')->default(0);
            $table->unsignedInteger('entries_count')->default(0);
            $table->timestamp('rebuilt_at')->nullable();
            $table->timestamps();

            $table->unique(['worker_profile_id', 'earning_date', 'currency'], 'worker_earnings_daily_unique');
        });

        Schema::create('worker_payout_accounts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('worker_profile_id')->constrained()->cascadeOnDelete();
            $table->string('method');
            $table->string('provider_code')->nullable();
            $table->string('account_label');
            $table->text('account_identifier_encrypted');
            $table->string('account_last4', 4);
            $table->string('holder_name');
            $table->string('verification_status')->default(PayoutAccountVerificationStatus::Pending->value);
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('verified_at')->nullable();
            $table->boolean('is_default')->default(false);
            $table->boolean('active')->default(true);
            $table->json('meta')->nullable();
            $table->timestamps();

            $table->index(['worker_profile_id', 'verification_status', 'active'], 'wpa_worker_status_idx');
        });

        Schema::create('payout_policies', function (Blueprint $table) {
            $table->id();
            $table->foreignId('zone_id')->nullable()->constrained('service_zones')->nullOnDelete();
            $table->string('name');
            $table->string('payout_mode')->default(PayoutMode::Manual->value);
            $table->string('payout_schedule')->default(PayoutSchedule::Weekly->value);
            $table->unsignedBigInteger('minimum_payout_minor')->default(0);
            $table->unsignedInteger('hold_days')->default(0);
            $table->boolean('require_verified_account')->default(true);
            $table->string('currency', 3)->default('NPR');
            $table->boolean('active')->default(true);
            $table->timestamps();
        });

        Schema::create('payout_periods', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->string('name');
            $table->foreignId('zone_id')->nullable()->constrained('service_zones')->nullOnDelete();
            $table->date('period_start_date');
            $table->date('period_end_date');
            $table->string('currency', 3);
            $table->string('status')->default(PayoutPeriodStatus::Open->value);
            $table->unsignedInteger('total_workers')->default(0);
            $table->unsignedBigInteger('total_gross_minor')->default(0);
            $table->unsignedBigInteger('total_net_minor')->default(0);
            $table->unsignedInteger('exception_count')->default(0);
            $table->timestamp('calculated_at')->nullable();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->timestamp('closed_at')->nullable();
            $table->json('meta')->nullable();
            $table->timestamps();

            $table->index(['status', 'period_start_date', 'period_end_date'], 'payout_periods_status_dates_idx');
        });

        Schema::create('payouts', function (Blueprint $table) {
            $table->id();
            $table->string('payout_number')->unique();
            $table->foreignId('payout_period_id')->constrained()->cascadeOnDelete();
            $table->foreignId('worker_profile_id')->constrained()->cascadeOnDelete();
            $table->foreignId('worker_payout_account_id')->nullable()->constrained()->nullOnDelete();
            $table->string('method')->nullable();
            $table->string('currency', 3);
            $table->unsignedBigInteger('gross_minor')->default(0);
            $table->unsignedBigInteger('deduction_minor')->default(0);
            $table->unsignedBigInteger('net_minor')->default(0);
            $table->string('status')->default(PayoutStatus::Pending->value);
            $table->string('failure_reason')->nullable();
            $table->string('external_reference')->nullable();
            $table->timestamp('processed_at')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->json('meta')->nullable();
            $table->timestamps();

            $table->unique(['payout_period_id', 'worker_profile_id']);
            $table->index(['status', 'payout_period_id']);
        });

        Schema::create('worker_earning_entries', function (Blueprint $table) {
            $table->id();
            $table->foreignId('worker_profile_id')->constrained()->cascadeOnDelete();
            $table->foreignId('worker_earning_id')->nullable()->constrained()->nullOnDelete();
            $table->string('source_type');
            $table->unsignedBigInteger('source_id');
            $table->foreignId('booking_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('worker_shift_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('compensation_plan_id')->nullable()->constrained('worker_compensation_plans')->nullOnDelete();
            $table->string('direction')->default(LedgerDirection::Credit->value);
            $table->unsignedBigInteger('amount_minor');
            $table->string('currency', 3);
            $table->string('status')->default(WorkerEarningStatus::Available->value);
            $table->string('idempotency_key')->unique();
            $table->json('policy_snapshot');
            $table->foreignId('reversed_entry_id')->nullable()->constrained('worker_earning_entries')->nullOnDelete();
            $table->string('notes')->nullable();
            $table->timestamp('earned_at');
            $table->timestamps();

            $table->index(['worker_profile_id', 'status', 'earned_at'], 'wee_worker_status_earned_idx');
            $table->index(['source_type', 'source_id']);
        });

        Schema::create('payout_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('payout_id')->constrained()->cascadeOnDelete();
            $table->foreignId('worker_earning_entry_id')->unique()->constrained()->restrictOnDelete();
            $table->bigInteger('amount_minor');
            $table->string('currency', 3);
            $table->string('description')->nullable();
            $table->timestamps();
        });

        Schema::create('payout_reconciliations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('payout_id')->constrained()->cascadeOnDelete();
            $table->string('provider');
            $table->string('external_reference')->nullable();
            $table->string('status');
            $table->unsignedBigInteger('settled_minor')->default(0);
            $table->json('raw_payload')->nullable();
            $table->timestamp('reconciled_at')->nullable();
            $table->foreignId('reconciled_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payout_reconciliations');
        Schema::dropIfExists('payout_items');
        Schema::dropIfExists('worker_earning_entries');
        Schema::dropIfExists('payouts');
        Schema::dropIfExists('payout_periods');
        Schema::dropIfExists('payout_policies');
        Schema::dropIfExists('worker_payout_accounts');
        Schema::dropIfExists('worker_earnings');
        Schema::dropIfExists('worker_shifts');
        Schema::dropIfExists('worker_compensation_plan_assignments');
        Schema::dropIfExists('worker_compensation_plans');
    }
};
