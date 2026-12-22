<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('booking_assignments', function (Blueprint $table): void {
            $table->unsignedSmallInteger('eta_minutes')->nullable()->after('distance_meters');
            $table->timestamp('eta_updated_at')->nullable()->after('eta_minutes');
        });

        Schema::table('bookings', function (Blueprint $table): void {
            $table->timestamp('no_show_reported_at')->nullable()->after('cancelled_at');
            $table->foreignId('no_show_reported_by')->nullable()->after('no_show_reported_at')->constrained('worker_profiles')->nullOnDelete();
            $table->timestamp('customer_coming_acknowledged_at')->nullable()->after('no_show_reported_by');
        });
    }

    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table): void {
            $table->dropConstrainedForeignId('no_show_reported_by');
            $table->dropColumn(['no_show_reported_at', 'customer_coming_acknowledged_at']);
        });

        Schema::table('booking_assignments', function (Blueprint $table): void {
            $table->dropColumn(['eta_minutes', 'eta_updated_at']);
        });
    }
};
