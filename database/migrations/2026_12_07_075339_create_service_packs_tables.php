<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('service_packs', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description')->nullable();
            $table->unsignedInteger('visit_count');
            $table->unsignedInteger('duration_minutes')->default(60);
            $table->unsignedInteger('validity_days')->default(30);
            $table->unsignedInteger('price');
            $table->unsignedInteger('original_price')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('customer_packs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('customer_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('service_pack_id')->constrained('service_packs')->cascadeOnDelete();
            $table->unsignedInteger('remaining_visits');
            $table->timestamp('expires_at');
            $table->string('status', 32)->default('active');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customer_packs');
        Schema::dropIfExists('service_packs');
    }
};
