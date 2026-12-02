<?php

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
        Schema::create('service_zones', function (Blueprint $table): void {
            $table->id();
            $table->string('name');
            $table->string('code', 32)->unique();
            $table->boolean('active')->default(true)->index();
            $table->json('geometry')->nullable();
            $table->decimal('center_latitude', 10, 7);
            $table->decimal('center_longitude', 10, 7);
            $table->decimal('dispatch_radius_km', 6, 2)->default(5.00);
            $table->string('timezone', 64)->default('Asia/Kathmandu');
            $table->timestamps();
        });

        Schema::create('zone_operating_hours', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('zone_id')->constrained('service_zones')->cascadeOnDelete();
            $table->unsignedTinyInteger('weekday'); // ISO-8601: 1 (Mon) - 7 (Sun)
            $table->time('opens_at');
            $table->time('closes_at');
            $table->boolean('is_closed')->default(false);
            $table->timestamps();

            $table->unique(['zone_id', 'weekday']);
        });

        Schema::table('worker_profiles', function (Blueprint $table): void {
            $table->foreign('home_zone_id')
                ->references('id')
                ->on('service_zones')
                ->nullOnDelete();
        });

        Schema::table('user_addresses', function (Blueprint $table): void {
            $table->foreign('zone_id')
                ->references('id')
                ->on('service_zones')
                ->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('user_addresses', function (Blueprint $table): void {
            $table->dropForeign(['zone_id']);
        });

        Schema::table('worker_profiles', function (Blueprint $table): void {
            $table->dropForeign(['home_zone_id']);
        });

        Schema::dropIfExists('zone_operating_hours');
        Schema::dropIfExists('service_zones');
    }
};
