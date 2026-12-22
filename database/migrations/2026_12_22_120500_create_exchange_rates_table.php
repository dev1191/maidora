<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('exchange_rates', function (Blueprint $table): void {
            $table->id();
            $table->string('base_currency', 3)->default('USD');
            $table->string('target_currency', 3);
            $table->decimal('rate', 18, 8);
            $table->string('source', 50)->default('openexchangerates');
            $table->timestamp('fetched_at')->nullable();
            $table->timestamps();

            $table->unique(['base_currency', 'target_currency']);
            $table->index('target_currency');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('exchange_rates');
    }
};
