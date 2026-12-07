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
        Schema::create('booking_conversations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('booking_id')->constrained('bookings')->cascadeOnDelete();
            $table->foreignId('customer_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('worker_id')->constrained('worker_profiles')->cascadeOnDelete();
            $table->timestamps();

            $table->unique(['booking_id', 'worker_id']);
        });

        Schema::create('booking_chat_messages', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('booking_conversation_id')
                ->constrained('booking_conversations')
                ->cascadeOnDelete();
            $table->foreignId('sender_id')->constrained('users')->cascadeOnDelete();
            $table->string('sender_role', 16);
            $table->text('body')->nullable();
            $table->json('attachments')->nullable();
            $table->timestamps();

            $table->index(['booking_conversation_id', 'id'], 'booking_chat_messages_conversation_idx');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('booking_chat_messages');
        Schema::dropIfExists('booking_conversations');
    }
};
