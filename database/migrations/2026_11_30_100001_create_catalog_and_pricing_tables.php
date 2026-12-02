<?php

use App\Enums\PricingModel;
use App\Enums\WorkerServiceEligibilityStatus;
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
        Schema::create('service_categories', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 120);
            $table->string('slug', 120)->unique();
            $table->text('description')->nullable();
            $table->boolean('active')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('services', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('category_id')->constrained('service_categories')->restrictOnDelete();
            $table->string('name', 150);
            $table->string('slug', 150)->unique();
            $table->text('description')->nullable();
            $table->boolean('active')->default(true)->index();
            $table->boolean('requires_skill')->default(false);
            $table->unsignedInteger('default_duration_minutes')->default(60);
            $table->string('pricing_model', 32)->default(PricingModel::Package->value);
            $table->unsignedInteger('min_duration_minutes')->nullable();
            $table->unsignedInteger('max_duration_minutes')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('service_packages', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('service_id')->constrained('services')->cascadeOnDelete();
            $table->string('name', 150);
            $table->text('description')->nullable();
            $table->unsignedInteger('duration_minutes');
            $table->decimal('base_price', 12, 2);
            $table->string('currency', 3)->default('NPR');
            $table->boolean('active')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('addons', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 150);
            $table->string('slug', 150)->unique();
            $table->text('description')->nullable();
            $table->decimal('price', 12, 2);
            $table->string('currency', 3)->default('NPR');
            $table->unsignedInteger('duration_delta_minutes')->default(0);
            $table->boolean('active')->default(true)->index();
            $table->timestamps();
        });

        Schema::create('package_addons', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('package_id')->constrained('service_packages')->cascadeOnDelete();
            $table->foreignId('addon_id')->constrained('addons')->cascadeOnDelete();
            $table->timestamps();

            $table->unique(['package_id', 'addon_id']);
        });

        Schema::create('zone_service_rules', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('zone_id')->constrained('service_zones')->cascadeOnDelete();
            $table->foreignId('service_id')->constrained('services')->cascadeOnDelete();
            $table->boolean('active')->default(true);
            $table->unsignedInteger('min_notice_minutes')->default(60);
            $table->boolean('instant_enabled')->default(true);
            $table->boolean('scheduled_enabled')->default(true);
            $table->unsignedInteger('capacity_limit')->nullable();
            $table->timestamps();

            $table->unique(['zone_id', 'service_id']);
        });

        Schema::create('pricing_rules', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 150);
            $table->string('code', 64)->unique();
            $table->foreignId('zone_id')->nullable()->constrained('service_zones')->nullOnDelete();
            $table->foreignId('service_id')->nullable()->constrained('services')->nullOnDelete();
            $table->string('modifier_type', 32)->default('percentage');
            $table->decimal('modifier_value', 12, 2)->default(0);
            $table->decimal('tax_rate_percent', 5, 2)->nullable();
            $table->decimal('platform_fee_amount', 12, 2)->nullable();
            $table->string('policy_version', 32)->default('v1');
            $table->timestamp('effective_from');
            $table->timestamp('effective_until')->nullable();
            $table->boolean('active')->default(true)->index();
            $table->timestamps();

            $table->index(['active', 'effective_from', 'effective_until'], 'pricing_rules_effective_idx');
        });

        Schema::create('worker_services', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('worker_id')->constrained('worker_profiles')->cascadeOnDelete();
            $table->foreignId('service_id')->constrained('services')->cascadeOnDelete();
            $table->string('eligibility_status', 32)->default(WorkerServiceEligibilityStatus::Pending->value);
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();

            $table->unique(['worker_id', 'service_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('worker_services');
        Schema::dropIfExists('pricing_rules');
        Schema::dropIfExists('zone_service_rules');
        Schema::dropIfExists('package_addons');
        Schema::dropIfExists('addons');
        Schema::dropIfExists('service_packages');
        Schema::dropIfExists('services');
        Schema::dropIfExists('service_categories');
    }
};
