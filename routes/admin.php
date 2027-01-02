<?php

use App\Http\Controllers\Admin\AdminApiCredentialController;
use App\Http\Controllers\Admin\AdminAuditLogController;
use App\Http\Controllers\Admin\AdminBackupController;
use App\Http\Controllers\Admin\AdminBlogController;
use App\Http\Controllers\Admin\AdminBookingController;
use App\Http\Controllers\Admin\AdminCampaignController;
use App\Http\Controllers\Admin\AdminCatalogController;
use App\Http\Controllers\Admin\AdminCompensationPlanController;
use App\Http\Controllers\Admin\AdminContentController;
use App\Http\Controllers\Admin\AdminCouponController;
use App\Http\Controllers\Admin\AdminCustomerController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminDispatchController;
use App\Http\Controllers\Admin\AdminEarningController;
use App\Http\Controllers\Admin\AdminExportController;
use App\Http\Controllers\Admin\AdminFinanceController;
use App\Http\Controllers\Admin\AdminIssueController;
use App\Http\Controllers\Admin\AdminNotificationController;
use App\Http\Controllers\Admin\AdminNotificationTemplateController;
use App\Http\Controllers\Admin\AdminOperationsController;
use App\Http\Controllers\Admin\AdminOptimizeController;
use App\Http\Controllers\Admin\AdminScheduleController;
use App\Http\Controllers\Admin\AdminPaymentController;
use App\Http\Controllers\Admin\AdminPaymentGatewayController;
use App\Http\Controllers\Admin\AdminPayoutController;
use App\Http\Controllers\Admin\AdminPayoutPeriodController;
use App\Http\Controllers\Admin\AdminPricingController;
use App\Http\Controllers\Admin\AdminReferralController;
use App\Http\Controllers\Admin\AdminRefundController;
use App\Http\Controllers\Admin\AdminRoleController;
use App\Http\Controllers\Admin\AdminServicePackController;
use App\Http\Controllers\Admin\AdminSettingsController;
use App\Http\Controllers\Admin\AdminShiftController;
use App\Http\Controllers\Admin\AdminStaffController;
use App\Http\Controllers\Admin\AdminWalletController;
use App\Http\Controllers\Admin\AdminWorkerController;
use App\Http\Controllers\Admin\AdminWorkerDocumentController;
use App\Http\Controllers\Admin\AdminZoneController;
use Illuminate\Support\Facades\Route;

// Protected admin and staff portal.
Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin.access', 'verified', 'demo.readonly'])->group(function () {
    Route::redirect('/', '/admin/dashboard')->name('index');
    Route::get('/dashboard', AdminDashboardController::class)->name('dashboard');
    Route::get('/dashboard/analytics', [AdminDashboardController::class, 'analytics'])->name('dashboard.analytics');
    Route::get('/finance/report', [AdminFinanceController::class, 'profitAndLoss'])->name('finance.report');
    Route::get('/finance/report/export', [AdminFinanceController::class, 'exportProfitAndLoss'])->name('finance.report.export');
    Route::get('/finance/report/pdf', [AdminFinanceController::class, 'printProfitAndLoss'])->name('finance.report.pdf');
    Route::post('/dashboard/refresh', [AdminDashboardController::class, 'refresh'])->name('dashboard.refresh');
    Route::get('/operations/queues', [AdminOperationsController::class, 'queues'])->name('operations.queues');
    Route::post('/operations/sos/{alert}/acknowledge', [AdminOperationsController::class, 'acknowledgeSos'])->name('operations.sos.acknowledge');
    Route::post('/tickets/{ticket}/claim', [AdminOperationsController::class, 'claimTicket'])->name('tickets.claim');
    Route::post('/tickets/{ticket}/transfer', [AdminOperationsController::class, 'transferTicket'])->name('tickets.transfer');

    Route::get('/workers', [AdminWorkerController::class, 'index'])->name('workers.index');
    Route::get('/exports/download/{filename}', [AdminExportController::class, 'download'])->name('exports.download');
    Route::get('/workers/export', [AdminExportController::class, 'workers'])->name('workers.export');
    Route::get('/workers/create', [AdminWorkerController::class, 'create'])->name('workers.create');
    Route::post('/workers', [AdminWorkerController::class, 'store'])->name('workers.store');
    Route::get('/workers/{worker}/edit', [AdminWorkerController::class, 'edit'])->name('workers.edit');
    Route::patch('/workers/{worker}', [AdminWorkerController::class, 'update'])->name('workers.update');
    Route::get('/workers/{worker}', [AdminWorkerController::class, 'show'])->name('workers.show');
    Route::delete('/workers/{worker}', [AdminWorkerController::class, 'destroy'])->name('workers.destroy');
    Route::patch('/workers/{worker}/approval', [AdminWorkerController::class, 'updateApproval'])
        ->name('workers.approval');
    Route::patch('/workers/{worker}/onboarding-stage', [AdminWorkerController::class, 'updateOnboardingStage'])
        ->name('workers.onboarding-stage');
    Route::patch('/workers/{worker}/services/{workerService}', [AdminWorkerController::class, 'reviewService'])
        ->name('workers.services.review');
    Route::post('/workers/{worker}/documents/approve-all', [AdminWorkerController::class, 'approveAllDocuments'])
        ->name('workers.documents.approve-all');
    Route::post('/workers/{worker}/services/approve-all', [AdminWorkerController::class, 'approveAllServices'])
        ->name('workers.services.approve-all');
    Route::post('/workers/{worker}/schedule', [AdminWorkerController::class, 'updateSchedule'])
        ->name('workers.schedule.update');

    Route::get('/worker-documents', [AdminWorkerDocumentController::class, 'index'])->name('worker-documents.index');
    Route::patch('/worker-documents/{document}/review', [AdminWorkerDocumentController::class, 'review'])
        ->name('worker-documents.review');
    Route::get('/worker-documents/{document}/file', [AdminWorkerDocumentController::class, 'download'])
        ->name('worker-documents.download');
    Route::get('/worker-document-types', [AdminWorkerDocumentController::class, 'typesIndex'])
        ->name('worker-document-types.index');
    Route::post('/worker-document-types', [AdminWorkerDocumentController::class, 'storeType'])
        ->name('worker-document-types.store');
    Route::put('/worker-document-types/{documentType}', [AdminWorkerDocumentController::class, 'updateType'])
        ->name('worker-document-types.update');
    Route::patch('/worker-document-types/{documentType}/toggle', [AdminWorkerDocumentController::class, 'toggleType'])
        ->name('worker-document-types.toggle');
    Route::delete('/worker-document-types/{documentType}', [AdminWorkerDocumentController::class, 'destroyType'])
        ->name('worker-document-types.destroy');

    Route::get('/customers', [AdminCustomerController::class, 'index'])->name('customers.index');
    Route::get('/customers/export', [AdminExportController::class, 'customers'])->name('customers.export');
    Route::get('/customers/{customer}/edit', [AdminCustomerController::class, 'edit'])->name('customers.edit');
    Route::get('/customers/{customer}', [AdminCustomerController::class, 'show'])->name('customers.show');
    Route::get('/customers/{customer}/bookings', [AdminCustomerController::class, 'bookings'])->name('customers.bookings');
    Route::get('/customers/{customer}/servicepacks', [AdminCustomerController::class, 'servicePacks'])->name('customers.servicepacks');
    Route::post('/customers/{customer}/servicepacks/{customerPack}/cancel', [AdminCustomerController::class, 'cancelServicePack'])->name('customers.servicepacks.cancel');
    Route::delete('/customers/{customer}/servicepacks/{customerPack}', [AdminCustomerController::class, 'destroyServicePack'])->name('customers.servicepacks.destroy');
    Route::put('/customers/{customer}', [AdminCustomerController::class, 'update'])->name('customers.update');
    Route::delete('/customers/{customer}', [AdminCustomerController::class, 'destroy'])->name('customers.destroy');
    Route::patch('/customers/{customer}/status', [AdminCustomerController::class, 'updateStatus'])
        ->name('customers.status');
    Route::post('/customers/{customer}/addresses', [AdminCustomerController::class, 'storeAddress'])
        ->name('customers.addresses.store');
    Route::patch('/customers/{customer}/addresses/{address}', [AdminCustomerController::class, 'updateAddress'])
        ->name('customers.addresses.update');

    Route::get('/bookings', [AdminBookingController::class, 'index'])->name('bookings.index');
    Route::get('/bookings/scheduled', [AdminBookingController::class, 'scheduled'])->name('bookings.scheduled');
    Route::get('/bookings/{booking}', [AdminBookingController::class, 'show'])->name('bookings.show');
    Route::get('/bookings/{booking}/invoice', [AdminBookingController::class, 'invoice'])->name('bookings.invoice');
    Route::post('/bookings/{booking}/cancel', [AdminBookingController::class, 'cancel'])->name('bookings.cancel');

    Route::get('/dispatch', [AdminDispatchController::class, 'index'])->name('dispatch.index');
    Route::get('/dispatch/candidates', [AdminDispatchController::class, 'candidates'])->name('dispatch.candidates');
    Route::post('/dispatch/{booking}/start', [AdminDispatchController::class, 'start'])->name('dispatch.start');
    Route::post('/dispatch/{booking}/assign', [AdminDispatchController::class, 'assign'])->name('dispatch.assign');
    Route::post('/dispatch/{booking}/reassign', [AdminDispatchController::class, 'reassign'])->name('dispatch.reassign');

    Route::get('/catalog', [AdminCatalogController::class, 'index'])->name('catalog.index');
    Route::post('/catalog/categories', [AdminCatalogController::class, 'storeCategory'])->name('catalog.categories.store');
    Route::put('/catalog/categories/{category}', [AdminCatalogController::class, 'updateCategory'])->name('catalog.categories.update');
    Route::patch('/catalog/categories/{category}/toggle', [AdminCatalogController::class, 'toggleCategory'])->name('catalog.categories.toggle');
    Route::delete('/catalog/categories/{category}', [AdminCatalogController::class, 'destroyCategory'])->name('catalog.categories.destroy');
    Route::post('/catalog/services', [AdminCatalogController::class, 'storeService'])->name('catalog.services.store');
    Route::put('/catalog/services/{service}', [AdminCatalogController::class, 'updateService'])->name('catalog.services.update');
    Route::post('/catalog/services/{service}/image', [AdminCatalogController::class, 'uploadServiceImage'])->name('catalog.services.image');
    Route::patch('/catalog/services/{service}/toggle', [AdminCatalogController::class, 'toggleService'])->name('catalog.services.toggle');
    Route::delete('/catalog/services/{service}', [AdminCatalogController::class, 'destroyService'])->name('catalog.services.destroy');

    Route::get('/pricing', [AdminPricingController::class, 'index'])->name('pricing.index');
    Route::post('/pricing/zone-rules', [AdminPricingController::class, 'upsertZoneRule'])->name('pricing.zone-rules.upsert');
    Route::put('/pricing/zone-rules/{zoneServiceRule}', [AdminPricingController::class, 'updateZoneRule'])->name('pricing.zone-rules.update');
    Route::delete('/pricing/zone-rules/{zoneServiceRule}', [AdminPricingController::class, 'destroyZoneRule'])->name('pricing.zone-rules.destroy');
    Route::post('/pricing/rules', [AdminPricingController::class, 'storePricingRule'])->name('pricing.rules.store');
    Route::put('/pricing/rules/{pricingRule}', [AdminPricingController::class, 'updatePricingRule'])->name('pricing.rules.update');
    Route::patch('/pricing/rules/{pricingRule}/toggle', [AdminPricingController::class, 'togglePricingRule'])->name('pricing.rules.toggle');

    Route::get('/coupons', [AdminCouponController::class, 'index'])->name('coupons.index');
    Route::post('/coupons', [AdminCouponController::class, 'store'])->name('coupons.store');
    Route::put('/coupons/{coupon}', [AdminCouponController::class, 'update'])->name('coupons.update');
    Route::patch('/coupons/{coupon}/toggle', [AdminCouponController::class, 'toggle'])->name('coupons.toggle');
    Route::delete('/coupons/{coupon}', [AdminCouponController::class, 'destroy'])->name('coupons.destroy');

    Route::get('/campaigns', [AdminCampaignController::class, 'index'])->name('campaigns.index');
    Route::post('/campaigns', [AdminCampaignController::class, 'store'])->name('campaigns.store');
    Route::put('/campaigns/{campaign}', [AdminCampaignController::class, 'update'])->name('campaigns.update');
    Route::patch('/campaigns/{campaign}/status', [AdminCampaignController::class, 'updateStatus'])->name('campaigns.status');
    Route::post('/campaigns/{campaign}/send', [AdminCampaignController::class, 'send'])->name('campaigns.send');
    Route::delete('/campaigns/{campaign}', [AdminCampaignController::class, 'destroy'])->name('campaigns.destroy');

    Route::get('/referrals', [AdminReferralController::class, 'index'])->name('referrals.index');
    Route::patch('/referrals/codes/{referralCode}/toggle', [AdminReferralController::class, 'toggleCode'])->name('referrals.codes.toggle');
    Route::post('/referrals/{referral}/reward', [AdminReferralController::class, 'markRewarded'])->name('referrals.reward');

    Route::get('/payments', [AdminPaymentController::class, 'index'])->name('payments.index');
    Route::post('/payments/{payment}/capture', [AdminPaymentController::class, 'capture'])->name('payments.capture');

    Route::get('/refunds', [AdminRefundController::class, 'index'])->name('refunds.index');
    Route::post('/refunds', [AdminRefundController::class, 'store'])->name('refunds.store');
    Route::post('/refunds/{refund}/approve', [AdminRefundController::class, 'approve'])->name('refunds.approve');
    Route::post('/refunds/{refund}/reject', [AdminRefundController::class, 'reject'])->name('refunds.reject');

    Route::get('/wallets', [AdminWalletController::class, 'index'])->name('wallets.index');
    Route::post('/wallets/{wallet}/adjust', [AdminWalletController::class, 'adjust'])->name('wallets.adjust');
    Route::patch('/wallets/{wallet}/freeze', [AdminWalletController::class, 'toggleFreeze'])->name('wallets.freeze');

    Route::get('/compensation-plans', [AdminCompensationPlanController::class, 'index'])->name('compensation-plans.index');
    Route::post('/compensation-plans', [AdminCompensationPlanController::class, 'store'])->name('compensation-plans.store');
    Route::put('/compensation-plans/{plan}', [AdminCompensationPlanController::class, 'update'])->name('compensation-plans.update');
    Route::get('/compensation-plans/assignments', [AdminCompensationPlanController::class, 'assignments'])->name('compensation-plans.assignments');
    Route::post('/compensation-plans/assign', [AdminCompensationPlanController::class, 'assign'])->name('compensation-plans.assign');
    Route::get('/compensation-plans/assignments', [AdminCompensationPlanController::class, 'assignments'])->name('compensation-plans.assignments.index');
    Route::get('/compensation-plans/workers', [AdminCompensationPlanController::class, 'searchWorkers'])->name('compensation-plans.workers');
    Route::put('/compensation-plans/assignments/{assignment}', [AdminCompensationPlanController::class, 'updateAssignment'])->name('compensation-plans.assignments.update');

    Route::get('/shifts', [AdminShiftController::class, 'index'])->name('shifts.index');
    Route::post('/shifts', [AdminShiftController::class, 'store'])->name('shifts.store');
    Route::put('/shifts/{shift}', [AdminShiftController::class, 'update'])->name('shifts.update');
    Route::delete('/shifts/{shift}', [AdminShiftController::class, 'destroy'])->name('shifts.destroy');
    Route::post('/shifts/{shift}/approve', [AdminShiftController::class, 'approve'])->name('shifts.approve');
    Route::post('/shifts/bulk-approve', [AdminShiftController::class, 'bulkApprove'])->name('shifts.bulk-approve');
    Route::post('/shifts/{shift}/reject', [AdminShiftController::class, 'reject'])->name('shifts.reject');
    Route::get('/shifts/leaves', [AdminShiftController::class, 'leaves'])->name('shifts.leaves.index');
    Route::post('/shifts/leaves/{leave}/approve', [AdminShiftController::class, 'approveLeave'])->name('shifts.leaves.approve');
    Route::post('/shifts/leaves/{leave}/reject', [AdminShiftController::class, 'rejectLeave'])->name('shifts.leaves.reject');
    Route::post('/shifts/{shift}/appeal/approve', [AdminShiftController::class, 'approveAppeal'])->name('shifts.appeal.approve');
    Route::post('/shifts/{shift}/appeal/reject', [AdminShiftController::class, 'rejectAppeal'])->name('shifts.appeal.reject');

    Route::get('/earnings', [AdminEarningController::class, 'index'])->name('earnings.index');
    Route::get('/earnings/export', [AdminEarningController::class, 'export'])->name('earnings.export');
    Route::get('/bookings/export', [AdminExportController::class, 'bookings'])->name('bookings.export');
    Route::get('/payments/export', [AdminExportController::class, 'payments'])->name('payments.export');
    Route::get('/refunds/export', [AdminExportController::class, 'refunds'])->name('refunds.export');
    Route::get('/payouts/export', [AdminExportController::class, 'payouts'])->name('payouts.export');
    Route::post('/earnings/entries/{entry}/reverse', [AdminEarningController::class, 'reverse'])->name('earnings.entries.reverse');

    Route::get('/payout-periods', [AdminPayoutPeriodController::class, 'index'])->name('payout-periods.index');
    Route::post('/payout-periods', [AdminPayoutPeriodController::class, 'store'])->name('payout-periods.store');
    Route::post('/payout-periods/{payoutPeriod}/build', [AdminPayoutPeriodController::class, 'build'])->name('payout-periods.build');
    Route::post('/payout-periods/{payoutPeriod}/approve', [AdminPayoutPeriodController::class, 'approve'])->name('payout-periods.approve');
    Route::post('/payout-periods/{payoutPeriod}/close', [AdminPayoutPeriodController::class, 'close'])->name('payout-periods.close');

    Route::get('/payouts', [AdminPayoutController::class, 'index'])->name('payouts.index');
    Route::post('/payouts/{payout}/retry', [AdminPayoutController::class, 'retry'])->name('payouts.retry');
    Route::post('/payout-accounts/{account}/verify', [AdminPayoutController::class, 'verifyAccount'])->name('payout-accounts.verify');

    Route::get('/issues', [AdminIssueController::class, 'index'])->name('issues.index');
    Route::post('/issues/{issue}/resolve', [AdminIssueController::class, 'resolve'])->name('issues.resolve');
    Route::post('/support-tickets/{ticket}/reply', [AdminIssueController::class, 'reply'])->name('support-tickets.reply');

    Route::get('/zones', [AdminZoneController::class, 'index'])->name('zones.index');
    Route::get('/zones/waitlists', [AdminZoneController::class, 'waitlists'])->name('zones.waitlists');
    Route::post('/zones', [AdminZoneController::class, 'store'])->name('zones.store');
    Route::put('/zones/{zone}', [AdminZoneController::class, 'update'])->name('zones.update');
    Route::delete('/zones/{zone}', [AdminZoneController::class, 'destroy'])->name('zones.destroy');

    Route::get('/staff', [AdminStaffController::class, 'index'])->name('staff.index');
    Route::post('/staff', [AdminStaffController::class, 'store'])->name('staff.store');
    Route::patch('/staff/{staff}', [AdminStaffController::class, 'update'])->name('staff.update');
    Route::delete('/staff/{staff}', [AdminStaffController::class, 'destroy'])->name('staff.destroy');

    Route::get('/roles', [AdminRoleController::class, 'index'])->name('roles.index');
    Route::put('/roles/{role}', [AdminRoleController::class, 'update'])->name('roles.update');

    Route::get('/audit-logs', [AdminAuditLogController::class, 'index'])->name('audit-logs.index');

    Route::get('/settings', [AdminSettingsController::class, 'edit'])->name('settings.edit');
    Route::get('/packs', [AdminServicePackController::class, 'index'])->name('packs.index');
    Route::post('/packs', [AdminServicePackController::class, 'store'])->name('packs.store');
    Route::put('/packs/{pack}', [AdminServicePackController::class, 'update'])->name('packs.update');
    Route::delete('/packs/{pack}', [AdminServicePackController::class, 'destroy'])->name('packs.destroy');
    Route::put('/settings', [AdminSettingsController::class, 'update'])->name('settings.update');
    Route::put('/settings/sla', [AdminSettingsController::class, 'updateSla'])->name('settings.sla.update');
    Route::put('/settings/payment-gateways/{paymentGateway:code}', [AdminPaymentGatewayController::class, 'update'])
        ->name('settings.payment-gateways.update');

    Route::get('/backups', [AdminBackupController::class, 'index'])->name('backups.index');
    Route::post('/backups/run', [AdminBackupController::class, 'run'])->name('backups.run');
    Route::get('/backups/download', [AdminBackupController::class, 'download'])->name('backups.download');
    Route::delete('/backups', [AdminBackupController::class, 'destroy'])->name('backups.destroy');
    Route::put('/settings/api-credentials/{provider}', [AdminApiCredentialController::class, 'upsert'])
        ->name('settings.api-credentials.upsert');
    Route::delete('/settings/api-credentials/{provider}', [AdminApiCredentialController::class, 'destroy'])
        ->name('settings.api-credentials.destroy');

    Route::get('/notifications', [AdminNotificationController::class, 'index'])
        ->name('notifications.index');
    Route::patch('/notifications/{id}/read', [AdminNotificationController::class, 'markRead'])
        ->name('notifications.read');
    Route::post('/notifications/read-all', [AdminNotificationController::class, 'markAllRead'])
        ->name('notifications.read-all');
    Route::delete('/notifications', [AdminNotificationController::class, 'clearAll'])
        ->name('notifications.clear-all');

    Route::get('/message-templates', [AdminNotificationTemplateController::class, 'index'])
        ->name('message-templates.index');
    Route::post('/message-templates', [AdminNotificationTemplateController::class, 'store'])
        ->name('message-templates.store');
    Route::put('/message-templates/{notificationTemplate}', [AdminNotificationTemplateController::class, 'update'])
        ->name('message-templates.update');
    Route::patch('/message-templates/{notificationTemplate}/toggle', [AdminNotificationTemplateController::class, 'toggle'])
        ->name('message-templates.toggle');
    Route::post('/message-templates/{notificationTemplate}/send-test', [AdminNotificationTemplateController::class, 'sendTest'])
        ->name('message-templates.send-test');
    Route::post('/message-templates/{notificationTemplate}/broadcast', [AdminNotificationTemplateController::class, 'broadcast'])
        ->name('message-templates.broadcast');
    Route::delete('/message-templates/{notificationTemplate}', [AdminNotificationTemplateController::class, 'destroy'])
        ->name('message-templates.destroy');

    Route::get('/blogs', [AdminBlogController::class, 'index'])->name('blogs.index');
    Route::get('/blogs/create', [AdminBlogController::class, 'create'])->name('blogs.create');
    Route::post('/blogs', [AdminBlogController::class, 'store'])->name('blogs.store');
    Route::get('/blogs/{blog}', [AdminBlogController::class, 'show'])->name('blogs.show');
    Route::get('/blogs/{blog}/edit', [AdminBlogController::class, 'edit'])->name('blogs.edit');
    Route::put('/blogs/{blog}', [AdminBlogController::class, 'update'])->name('blogs.update');
    Route::delete('/blogs/{blog}', [AdminBlogController::class, 'destroy'])->name('blogs.destroy');

    Route::get('/content', [AdminContentController::class, 'index'])->name('content.index');
    Route::post('/content/pages', [AdminContentController::class, 'storePage'])->name('content.pages.store');
    Route::post('/content/faqs', [AdminContentController::class, 'storeFaq'])->name('content.faqs.store');
    Route::put('/content/faqs/{faq}', [AdminContentController::class, 'updateFaq'])->name('content.faqs.update');
    Route::delete('/content/faqs/{faq}', [AdminContentController::class, 'destroyFaq'])->name('content.faqs.destroy');
    Route::put('/content/pages/{page}', [AdminContentController::class, 'updatePage'])->name('content.pages.update');
    Route::patch('/content/submissions/{submission}', [AdminContentController::class, 'updateSubmissionStatus'])
        ->name('content.submissions.update');

    Route::post('/system/optimize', AdminOptimizeController::class)
        ->name('system.optimize');

    Route::get('/schedules', [AdminScheduleController::class, 'index'])
        ->name('schedules.index');
    Route::post('/schedules/run', [AdminScheduleController::class, 'run'])
        ->name('schedules.run');
});
