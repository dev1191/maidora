<?php

use App\Enums\BookingQuoteStatus;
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
        Schema::create('booking_quotes', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->foreignId('customer_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('address_id')->nullable()->constrained('user_addresses')->nullOnDelete();
            $table->foreignId('zone_id')->constrained('service_zones')->restrictOnDelete();
            $table->string('booking_type', 32);
            $table->string('currency', 3);
            $table->json('items_snapshot');
            $table->json('pricing_snapshot');
            $table->unsignedInteger('duration_minutes');
            $table->decimal('subtotal', 12, 2);
            $table->decimal('addons_total', 12, 2)->default(0);
            $table->decimal('discount_total', 12, 2)->default(0);
            $table->decimal('tax_total', 12, 2)->default(0);
            $table->decimal('total_amount', 12, 2);
            $table->string('status', 32)->default(BookingQuoteStatus::Valid->value)->index();
            $table->timestamp('expires_at')->index();
            $table->timestamp('consumed_at')->nullable();
            $table->string('idempotency_key', 128)->nullable();
            $table->timestamps();

            $table->unique(['customer_id', 'idempotency_key'], 'booking_quotes_customer_idempotency_unique');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('booking_quotes');
    }
};
