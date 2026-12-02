<?php

use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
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
        Schema::create('bookings', function (Blueprint $table): void {
            $table->id();
            $table->string('booking_number', 32)->unique();
            $table->foreignId('customer_id')->constrained('users')->restrictOnDelete();
            $table->foreignId('address_id')->constrained('user_addresses')->restrictOnDelete();
            $table->foreignId('zone_id')->constrained('service_zones')->restrictOnDelete();
            $table->foreignUuid('quote_id')->nullable()->constrained('booking_quotes')->nullOnDelete();
            $table->string('booking_type', 32);
            $table->timestamp('scheduled_start_at')->nullable();
            $table->timestamp('scheduled_end_at')->nullable();
            $table->timestamp('service_start_at')->nullable();
            $table->timestamp('service_end_at')->nullable();
            $table->unsignedInteger('duration_minutes');
            $table->string('status', 32)->default(BookingStatus::Pending->value);
            $table->string('currency', 3);
            $table->decimal('subtotal', 12, 2);
            $table->decimal('addon_total', 12, 2)->default(0);
            $table->decimal('discount_total', 12, 2)->default(0);
            $table->decimal('tax_total', 12, 2)->default(0);
            $table->decimal('total_amount', 12, 2);
            $table->json('pricing_snapshot');
            $table->json('address_snapshot');
            $table->string('cancellation_reason_code', 64)->nullable();
            $table->decimal('cancellation_fee_amount', 12, 2)->default(0);
            $table->foreignId('cancelled_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('cancelled_at')->nullable();
            $table->string('payment_status', 32)->default(PaymentStatus::Unpaid->value);
            $table->string('idempotency_key', 128)->nullable();
            $table->unsignedInteger('version')->default(1);
            $table->timestamps();

            $table->unique(['customer_id', 'idempotency_key'], 'bookings_customer_idempotency_unique');
            $table->index(['status', 'created_at']);
            $table->index(['zone_id', 'status']);
            $table->index(['customer_id', 'created_at']);
            $table->index(['zone_id', 'booking_type', 'scheduled_start_at', 'scheduled_end_at'], 'bookings_scheduled_capacity_idx');
        });

        Schema::create('booking_items', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('booking_id')->constrained('bookings')->cascadeOnDelete();
            $table->foreignId('service_id')->constrained('services')->restrictOnDelete();
            $table->foreignId('package_id')->nullable()->constrained('service_packages')->nullOnDelete();
            $table->foreignId('addon_id')->nullable()->constrained('addons')->nullOnDelete();
            $table->string('item_type', 32);
            $table->string('name_snapshot');
            $table->unsignedInteger('duration_minutes');
            $table->unsignedInteger('quantity')->default(1);
            $table->decimal('unit_price', 12, 2);
            $table->decimal('total_price', 12, 2);
            $table->json('metadata_snapshot')->nullable();
            $table->timestamps();
        });

        Schema::create('booking_status_history', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('booking_id')->constrained('bookings')->cascadeOnDelete();
            $table->string('from_status', 32)->nullable();
            $table->string('to_status', 32);
            $table->string('actor_type', 32);
            $table->unsignedBigInteger('actor_id')->nullable();
            $table->string('reason_code', 64)->nullable();
            $table->json('metadata')->nullable();
            $table->timestamp('created_at');

            $table->index(['booking_id', 'created_at']);
        });

        Schema::create('booking_reschedule_history', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('booking_id')->constrained('bookings')->cascadeOnDelete();
            $table->timestamp('old_start_at')->nullable();
            $table->timestamp('old_end_at')->nullable();
            $table->timestamp('new_start_at');
            $table->timestamp('new_end_at');
            $table->string('changed_by_type', 32);
            $table->unsignedBigInteger('changed_by_id')->nullable();
            $table->string('reason')->nullable();
            $table->decimal('fee_amount', 12, 2)->default(0);
            $table->string('currency', 3);
            $table->timestamp('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('booking_reschedule_history');
        Schema::dropIfExists('booking_status_history');
        Schema::dropIfExists('booking_items');
        Schema::dropIfExists('bookings');
    }
};
