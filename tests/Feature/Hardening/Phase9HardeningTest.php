<?php

use App\Domain\Compensation\Models\Payout;
use App\Domain\Compensation\Models\PayoutPeriod;
use App\Domain\Compensation\Models\WorkerPayoutAccount;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\PayoutAccountVerificationStatus;
use App\Enums\PayoutMethod;
use App\Enums\PayoutPeriodStatus;
use App\Enums\PayoutStatus;
use App\Enums\WorkerDocumentStatus;
use App\Models\User;
use Database\Seeders\PilotCohortSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Spatie\Permission\Models\Permission;

uses(RefreshDatabase::class);

beforeEach(function (): void {
    foreach (PermissionCatalog::allPermissions() as $permission) {
        Permission::findOrCreate($permission, 'web');
    }
});

it('exposes health readiness endpoint with UTC server timestamp and X-Request-Id header', function (): void {
    $response = $this->getJson('/api/v1/health')
        ->assertOk()
        ->assertHeader('X-Request-Id')
        ->assertJsonPath('data.status', 'ok')
        ->assertJsonPath('data.checks.database', 'ok')
        ->assertJsonPath('data.checks.cache', 'ok');

    expect($response->json('data.server_time'))->toBeString();
});

it('enforces rate limiting on OTP requests and strict admin boundary on web routes', function (): void {
    RateLimiter::clear('otp-ip:127.0.0.1');

    for ($i = 1; $i <= 20; $i++) {
        $this->postJson('/api/v1/auth/otp/request', [
            'phone' => sprintf('+9779800001%03d', $i),
            'purpose' => 'login',
        ])->assertSuccessful();
    }

    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800001999',
        'purpose' => 'login',
    ])->assertTooManyRequests();

    $customer = User::factory()->create(['email_verified_at' => now()]);
    $this->actingAs($customer)->get('/admin/dashboard')->assertForbidden();
    $this->actingAs($customer)->get('/admin/settings')->assertForbidden();
    $this->actingAs($customer)->get('/admin/payouts')->assertForbidden();
});

it('masks payout account identifiers in worker APIs and protects KYC document downloads', function (): void {
    Storage::fake('local');

    $workerUser = User::factory()->create();
    $worker = WorkerProfile::factory()->create(['user_id' => $workerUser->id]);

    $account = WorkerPayoutAccount::query()->create([
        'worker_profile_id' => $worker->id,
        'method' => PayoutMethod::BankTransfer,
        'provider_code' => 'NIBL',
        'account_label' => 'Primary Bank',
        'account_identifier_encrypted' => 'SECRET_ACCOUNT_99887766',
        'account_last4' => '7766',
        'holder_name' => 'Worker One',
        'verification_status' => PayoutAccountVerificationStatus::Verified,
        'verified_at' => now(),
        'is_default' => true,
        'active' => true,
    ]);

    $period = PayoutPeriod::query()->create([
        'code' => 'PP-SEC-01',
        'name' => 'Security Audit Batch',
        'period_start_date' => '2026-12-01',
        'period_end_date' => '2026-12-07',
        'currency' => 'NPR',
        'status' => PayoutPeriodStatus::Approved,
    ]);

    Payout::query()->create([
        'payout_number' => 'PAY-SEC-001',
        'payout_period_id' => $period->id,
        'worker_profile_id' => $worker->id,
        'worker_payout_account_id' => $account->id,
        'method' => PayoutMethod::BankTransfer,
        'currency' => 'NPR',
        'gross_minor' => 50000,
        'deduction_minor' => 0,
        'net_minor' => 50000,
        'status' => PayoutStatus::Pending,
    ]);

    Sanctum::actingAs($workerUser);
    $this->getJson('/api/v1/worker/payouts')
        ->assertOk()
        ->assertDontSee('SECRET_ACCOUNT_99887766')
        ->assertJsonPath('data.0.masked_account', '****7766');

    $docType = WorkerDocumentType::query()->create([
        'slug' => 'citizenship',
        'name' => 'Citizenship',
        'required' => true,
        'active' => true,
    ]);

    Storage::disk('local')->put('worker-documents/secret-kyc.pdf', 'pdf-bytes');
    $document = WorkerDocument::query()->create([
        'worker_id' => $worker->id,
        'document_type_id' => $docType->id,
        'storage_path' => 'worker-documents/secret-kyc.pdf',
        'original_filename' => 'secret-kyc.pdf',
        'mime_type' => 'application/pdf',
        'status' => WorkerDocumentStatus::Pending,
    ]);

    // Unprivileged user cannot download private KYC file
    $otherUser = User::factory()->create(['email_verified_at' => now()]);
    $this->actingAs($otherUser)->get("/admin/worker-documents/{$document->id}/file")->assertForbidden();

    // Verifier with permission can download
    $verifier = User::factory()->create(['email_verified_at' => now()]);
    $verifier->givePermissionTo(['admin.access', 'worker_documents.review']);
    $this->actingAs($verifier)->get("/admin/worker-documents/{$document->id}/file")->assertOk();
});

it('seeds the single-zone pilot cohort idempotently', function (): void {
    $this->seed(PilotCohortSeeder::class);
    $this->seed(PilotCohortSeeder::class);

    expect(WorkerProfile::query()->where('worker_code', 'like', 'PLT-%')->count())->toBe(5);
});
