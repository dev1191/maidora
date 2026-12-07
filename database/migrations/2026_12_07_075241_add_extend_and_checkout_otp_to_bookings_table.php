<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->string('checkout_otp', 6)->nullable()->after('tip_paid_at');
            $table->unsignedInteger('extended_minutes')->default(0)->after('checkout_otp');
        });
    }

    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->dropColumn(['checkout_otp', 'extended_minutes']);
        });
    }
};
