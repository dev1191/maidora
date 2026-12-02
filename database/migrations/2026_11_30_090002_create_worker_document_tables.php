<?php

use App\Enums\WorkerDocumentStatus;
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
        Schema::create('worker_document_types', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 120);
            $table->string('slug', 64)->unique();
            $table->text('description')->nullable();
            $table->boolean('is_required')->default(true);
            $table->boolean('requires_expiry')->default(false);
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('worker_documents', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('worker_id')->constrained('worker_profiles')->cascadeOnDelete();
            $table->foreignId('document_type_id')->constrained('worker_document_types')->restrictOnDelete();
            $table->string('storage_path');
            $table->string('original_filename')->nullable();
            $table->string('mime_type', 120)->nullable();
            $table->string('document_number', 120)->nullable();
            $table->date('issued_at')->nullable();
            $table->date('expires_at')->nullable();
            $table->string('status', 32)->default(WorkerDocumentStatus::Pending->value);
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('reviewed_at')->nullable();
            $table->text('rejection_reason')->nullable();
            $table->timestamps();

            $table->index(['worker_id', 'document_type_id', 'status'], 'worker_docs_worker_type_status_idx');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('worker_documents');
        Schema::dropIfExists('worker_document_types');
    }
};
