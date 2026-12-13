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
        Schema::table('bookings', function (Blueprint $table) {
            $table->string('start_code_hash')->nullable()->after('checkout_otp');
            $table->text('start_code_encrypted')->nullable()->after('start_code_hash');
            $table->timestamp('start_code_expires_at')->nullable()->after('start_code_encrypted');
            $table->unsignedSmallInteger('start_code_attempts')->default(0)->after('start_code_expires_at');
            $table->timestamp('start_code_locked_until')->nullable()->after('start_code_attempts');

            $table->string('completion_code_hash')->nullable()->after('start_code_locked_until');
            $table->text('completion_code_encrypted')->nullable()->after('completion_code_hash');
            $table->timestamp('completion_code_expires_at')->nullable()->after('completion_code_encrypted');
            $table->unsignedSmallInteger('completion_code_attempts')->default(0)->after('completion_code_expires_at');
            $table->timestamp('completion_code_locked_until')->nullable()->after('completion_code_attempts');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->dropColumn([
                'start_code_hash',
                'start_code_encrypted',
                'start_code_expires_at',
                'start_code_attempts',
                'start_code_locked_until',
                'completion_code_hash',
                'completion_code_encrypted',
                'completion_code_expires_at',
                'completion_code_attempts',
                'completion_code_locked_until',
            ]);
        });
    }
};
