<?php

use App\Http\Controllers\Api\V1\AddressController;
use App\Http\Controllers\Api\V1\AuthOtpController;
use App\Http\Controllers\Api\V1\AuthRegistrationController;
use App\Http\Controllers\Api\V1\BookingCallController;
use App\Http\Controllers\Api\V1\BookingChatController;
use App\Http\Controllers\Api\V1\BookingController;
use App\Http\Controllers\Api\V1\BookingExtendController;
use App\Http\Controllers\Api\V1\BookingIssueController;
use App\Http\Controllers\Api\V1\BookingReviewController;
use App\Http\Controllers\Api\V1\BookingSlotController;
use App\Http\Controllers\Api\V1\BookingTipController;
use App\Http\Controllers\Api\V1\BookingTrackingController;
use App\Http\Controllers\Api\V1\CampaignController;
use App\Http\Controllers\Api\V1\ConfigController;
use App\Http\Controllers\Api\V1\ContentController;
use App\Http\Controllers\Api\V1\CouponController;
use App\Http\Controllers\Api\V1\DeviceController;
use App\Http\Controllers\Api\V1\EmergencyContactController;
use App\Http\Controllers\Api\V1\FavoriteWorkerController;
use App\Http\Controllers\Api\V1\HealthController;
use App\Http\Controllers\Api\V1\MeController;
use App\Http\Controllers\Api\V1\NotificationController;
use App\Http\Controllers\Api\V1\PaymentController;
use App\Http\Controllers\Api\V1\PaymentWebhookController;
use App\Http\Controllers\Api\V1\QuoteController;
use App\Http\Controllers\Api\V1\ReferralController;
use App\Http\Controllers\Api\V1\ServicePackController;
use App\Http\Controllers\Api\V1\SupportTicketController;
use App\Http\Controllers\Api\V1\V2HomeController;
use App\Http\Controllers\Api\V1\WorkerAppFeaturesController;
use App\Http\Controllers\Api\V1\WorkerAvailabilityController;
use App\Http\Controllers\Api\V1\WorkerDocumentController;
use App\Http\Controllers\Api\V1\WorkerEarningController;
use App\Http\Controllers\Api\V1\WorkerJobController;
use App\Http\Controllers\Api\V1\WorkerOfferController;
use App\Http\Controllers\Api\V1\WorkerOnboardingController;
use App\Http\Controllers\Api\V1\WorkerServiceController;
use App\Http\Controllers\Api\V1\WorkerShiftController;
use App\Http\Controllers\Api\V1\WorkerV2Controller;
use App\Http\Controllers\Api\V1\WorkerVerificationController;
use App\Http\Controllers\Api\V1\ZoneController;
use Illuminate\Support\Facades\Broadcast;
use Illuminate\Support\Facades\Route;

Broadcast::routes(['middleware' => ['auth:sanctum', 'throttle:api']]);

Route::prefix('v1')->name('api.v1.')->group(function () {
    Route::get('health', HealthController::class)->name('health');
    Route::get('config', [ConfigController::class, 'show'])->name('config');

    Route::post('auth/otp/request', [AuthOtpController::class, 'requestOtp'])
        ->middleware('throttle:otp-request')
        ->name('auth.otp.request');

    Route::post('auth/otp/verify', [AuthOtpController::class, 'verifyOtp'])
        ->middleware('throttle:otp-verify')
        ->name('auth.otp.verify');

    Route::post('auth/register/customer', [AuthRegistrationController::class, 'registerCustomer'])
        ->middleware('throttle:otp-request')
        ->name('auth.register.customer');

    Route::post('auth/register/worker', [AuthRegistrationController::class, 'registerWorker'])
        ->middleware('throttle:otp-request')
        ->name('auth.register.worker');

    Route::get('zones/check', [ZoneController::class, 'check'])->name('zones.check');
    Route::get('zones', [ZoneController::class, 'index'])->name('zones.index');
    Route::post('zones/waitlist', [ZoneController::class, 'waitlist'])->name('zones.waitlist');

    Route::get('campaigns', [CampaignController::class, 'index'])->name('campaigns.index');
    Route::get('campaigns/{campaign}', [CampaignController::class, 'show'])->name('campaigns.show');

    Route::get('workers/{worker}/profile', [WorkerVerificationController::class, 'profile'])
        ->name('workers.profile');
    Route::get('workers/{worker}/reviews', [WorkerVerificationController::class, 'reviews'])
        ->name('workers.reviews');

    Route::post('payments/webhooks/{provider}', [PaymentWebhookController::class, 'handle'])
        ->middleware('throttle:webhooks')
        ->name('payments.webhooks.handle');

    // Razorpay redirect callback after customer completes payment.
    // This must stay outside auth:sanctum because Razorpay's browser redirect
    // carries no Sanctum session; it would otherwise hit a 401 Unauthorized.
    Route::get('payments/{payment}', [PaymentController::class, 'show'])->name('payments.show');

    Route::middleware(['auth:sanctum', 'throttle:api'])->group(function () {
        Route::post('auth/logout', [AuthOtpController::class, 'logout'])->name('auth.logout');

        Route::get('me', [MeController::class, 'show'])->name('me.show');
        Route::patch('me', [MeController::class, 'update'])->name('me.update');
        Route::delete('me', [MeController::class, 'destroy'])->name('me.destroy');
        Route::get('me/privacy', [MeController::class, 'privacy'])->name('me.privacy');
        Route::post('me/data-export', [MeController::class, 'requestDataExport'])->name('me.data-export');
        Route::get('me/data-export/download', [MeController::class, 'downloadDataExport'])->name('me.data-export.download');

        Route::get('me/emergency-contacts', [EmergencyContactController::class, 'index'])->name('emergency-contacts.index');
        Route::post('me/emergency-contacts', [EmergencyContactController::class, 'store'])->name('emergency-contacts.store');
        Route::patch('me/emergency-contacts/{contact}', [EmergencyContactController::class, 'update'])->name('emergency-contacts.update');
        Route::delete('me/emergency-contacts/{contact}', [EmergencyContactController::class, 'destroy'])->name('emergency-contacts.destroy');

        Route::get('addresses', [AddressController::class, 'index'])->name('addresses.index');
        Route::post('addresses', [AddressController::class, 'store'])->name('addresses.store');
        Route::patch('addresses/{address}', [AddressController::class, 'update'])->name('addresses.update');
        Route::delete('addresses/{address}', [AddressController::class, 'destroy'])->name('addresses.destroy');

        Route::get('devices', [DeviceController::class, 'index'])->name('devices.index');
        Route::post('devices', [DeviceController::class, 'store'])->name('devices.store');
        Route::delete('devices/{device}', [DeviceController::class, 'destroy'])->name('devices.destroy');

        Route::get('notifications', [NotificationController::class, 'index'])->name('notifications.index');
        Route::post('notifications/read-all', [NotificationController::class, 'markAllRead'])->name('notifications.read-all');
        Route::post('notifications/test-push', [NotificationController::class, 'sendTest'])->name('notifications.test-push');
        Route::post('notifications/{notification}/read', [NotificationController::class, 'markRead'])->name('notifications.read');
        Route::get('notifications/preferences', [NotificationController::class, 'preferences'])->name('notifications.preferences');
        Route::patch('notifications/preferences', [NotificationController::class, 'updatePreferences'])->name('notifications.preferences.update');

        Route::get('content/faqs', [ContentController::class, 'faqs'])->name('content.faqs');
        Route::get('content/pages', [ContentController::class, 'pages'])->name('content.pages');
        Route::get('content/pages/{slug}', [ContentController::class, 'page'])->name('content.pages.show');

        Route::get('bookings/slots', [BookingSlotController::class, 'index'])->name('bookings.slots');
        Route::post('bookings/quote', [QuoteController::class, 'store'])->name('bookings.quote');
        Route::post('bookings', [BookingController::class, 'store'])->name('bookings.store');
        Route::get('bookings', [BookingController::class, 'index'])->name('bookings.index');
        Route::get('bookings/{booking}', [BookingController::class, 'show'])->name('bookings.show');
        Route::get('bookings/{booking}/chat', [BookingChatController::class, 'show'])->name('bookings.chat.show');
        Route::get('conversations/{conversation}/messages', [BookingChatController::class, 'indexMessages'])->name('conversations.messages.index');
        Route::post('conversations/{conversation}/messages', [BookingChatController::class, 'storeMessage'])->name('conversations.messages.store');
        Route::get('chat/messages/{message}/attachments/{attachment}', [BookingChatController::class, 'showAttachment'])
            ->whereNumber('attachment')
            ->name('chat.messages.attachments.show');
        Route::get('bookings/{booking}/invoice', [BookingController::class, 'invoice'])->name('bookings.invoice');
        Route::post('bookings/{booking}/invoice/email', [BookingController::class, 'invoiceEmail'])->name('bookings.invoice-email');
        Route::post('bookings/{booking}/call', [BookingCallController::class, 'call'])->name('bookings.call');
        Route::post('bookings/{booking}/share', [BookingController::class, 'share'])->name('bookings.share');
        Route::get('bookings/{booking}/tracking', [BookingTrackingController::class, 'show'])->name('bookings.tracking');
        Route::post('bookings/{booking}/cancel', [BookingController::class, 'cancel'])->name('bookings.cancel');
        Route::post('bookings/{booking}/reschedule', [BookingController::class, 'reschedule'])->name('bookings.reschedule');
        Route::post('bookings/{booking}/rating', [BookingReviewController::class, 'store'])->name('bookings.rating');
        Route::post('bookings/{booking}/tip', [BookingTipController::class, 'store'])->name('bookings.tip');
        Route::post('bookings/{booking}/extend', [BookingExtendController::class, 'store'])->name('bookings.extend');
        Route::post('bookings/{booking}/issues', [BookingIssueController::class, 'store'])->name('bookings.issues');

        Route::get('support/tickets', [SupportTicketController::class, 'index'])->name('support.tickets.index');
        Route::post('support/tickets', [SupportTicketController::class, 'store'])->name('support.tickets.store');
        Route::get('support/tickets/{ticket}', [SupportTicketController::class, 'show'])->name('support.tickets.show');
        Route::post('support/tickets/{ticket}/messages', [SupportTicketController::class, 'storeMessage'])->name('support.tickets.messages.store');

        Route::get('payment-gateways', [PaymentController::class, 'gateways'])->name('payment-gateways.index');
        Route::get('rating-tags', [BookingReviewController::class, 'tags'])->name('rating-tags.index');
        Route::get('favorites/workers', [FavoriteWorkerController::class, 'index'])->name('favorites.workers.index');
        Route::post('workers/{worker}/favorite', [FavoriteWorkerController::class, 'store'])->name('workers.favorite.store');
        Route::delete('workers/{worker}/favorite', [FavoriteWorkerController::class, 'destroy'])->name('workers.favorite.destroy');
        Route::get('workers/{worker}/verification-certificate', [WorkerVerificationController::class, 'show'])->name('workers.verification-certificate');
        Route::get('referrals', [ReferralController::class, 'index'])->name('referrals.index');
        Route::get('packs', [ServicePackController::class, 'index'])->name('packs.index');
        Route::get('home', [V2HomeController::class, 'home'])->name('v2.home');
        Route::get('instant/quote', [V2HomeController::class, 'instantQuote'])->name('v2.instant.quote');
        Route::get('offers/starter-pack', [V2HomeController::class, 'starterPack'])->name('v2.offers.starter-pack');
        Route::get('favorites/workers/next-slots', [V2HomeController::class, 'favoriteWorkersNextSlots'])->name('v2.favorites.next-slots');
        Route::patch('addresses/{address}/home-profile', [V2HomeController::class, 'updateHomeProfile'])->name('v2.addresses.home-profile');
        Route::get('me/packs', [ServicePackController::class, 'myPacks'])->name('me.packs');
        Route::get('me/packs/{customerPack}', [ServicePackController::class, 'showCustomerPack'])->name('me.packs.show');
        Route::get('bookings/{booking}/extend-options', [BookingController::class, 'extendOptions'])->name('bookings.extend-options');
        Route::post('bookings/{booking}/finish-early', [BookingController::class, 'finishEarly'])->name('bookings.finish-early');
        Route::post('bookings/{booking}/alternative', [BookingController::class, 'alternative'])->name('bookings.alternative');
        Route::post('bookings/{booking}/coming', [BookingController::class, 'coming'])->name('bookings.coming');
        Route::post('packs/{pack}/purchase', [ServicePackController::class, 'purchase'])->name('packs.purchase');
        Route::post('coupons/validate', [CouponController::class, 'validateCode'])->name('coupons.validate');
        Route::post('payments/checkout', [PaymentController::class, 'checkout'])->name('payments.checkout');
        Route::get('payments', [PaymentController::class, 'index'])->name('payments.index');
        Route::get('customer/credits', [PaymentController::class, 'credits'])->name('payments.credits');
        Route::post('payments/{payment}/retry', [PaymentController::class, 'retry'])->name('payments.retry');
        Route::post('payments/{payment}/confirm', [PaymentController::class, 'confirm'])->name('payments.confirm');
        Route::post('payments/{payment}/attempt-failed', [PaymentController::class, 'attemptFailed'])->name('payments.attempt-failed');

        Route::prefix('worker')->name('worker.')->group(function () {
            Route::post('profile', [WorkerOnboardingController::class, 'store'])->name('profile.store');
            Route::get('profile/status', [WorkerOnboardingController::class, 'status'])->name('profile.status');
            Route::delete('account', [MeController::class, 'destroy'])->name('account.destroy');
            Route::post('documents', [WorkerDocumentController::class, 'store'])->name('documents.store');
            Route::get('services', [WorkerServiceController::class, 'index'])->name('services.index');
            Route::patch('services', [WorkerServiceController::class, 'update'])->name('services.update');

            Route::post('availability/online', [WorkerAvailabilityController::class, 'goOnline'])->name('availability.online');
            Route::get('availability', [WorkerV2Controller::class, 'availability'])->name('v2.availability');
            Route::patch('availability', [WorkerV2Controller::class, 'updateAvailability'])->name('v2.availability.update');
            Route::get('today', [WorkerV2Controller::class, 'today'])->name('v2.today');
            Route::post('attendance/check-in', [WorkerV2Controller::class, 'attendanceCheckIn'])->name('v2.attendance.check-in');
            Route::get('plan', [WorkerV2Controller::class, 'plan'])->name('v2.plan');
            Route::get('plans', [WorkerV2Controller::class, 'plans'])->name('v2.plans');
            Route::get('attendance-rules', [WorkerV2Controller::class, 'attendanceRules'])->name('v2.attendance-rules');
            Route::post('attendance-rules/accept', [WorkerV2Controller::class, 'acceptAttendanceRules'])->name('v2.attendance-rules.accept');
            Route::post('day/start', [WorkerV2Controller::class, 'dayStart'])->name('v2.day.start');
            Route::post('day/delay', [WorkerV2Controller::class, 'dayDelay'])->name('v2.day.delay');
            Route::get('attendance', [WorkerV2Controller::class, 'attendanceHistory'])->name('v2.attendance.index');
            Route::post('attendance/{attendance}/appeal', [WorkerV2Controller::class, 'attendanceAppeal'])->name('v2.attendance.appeal');
            Route::get('leave', [WorkerV2Controller::class, 'leaveIndex'])->name('v2.leave.index');
            Route::post('leave', [WorkerV2Controller::class, 'leaveStore'])->name('v2.leave.store');
            Route::delete('leave/{leave}', [WorkerV2Controller::class, 'leaveDestroy'])->name('v2.leave.destroy');
            Route::post('bookings/{booking}/eta', [WorkerV2Controller::class, 'bookingEta'])->name('v2.bookings.eta');
            Route::post('bookings/{booking}/release', [WorkerV2Controller::class, 'bookingRelease'])->name('v2.bookings.release');
            Route::post('bookings/{booking}/no-show', [WorkerV2Controller::class, 'bookingNoShow'])->name('v2.bookings.no-show');
            Route::get('statements/monthly', [WorkerEarningController::class, 'monthlyStatement'])->name('statements.monthly');
            Route::get('statements/tax-certificate', [WorkerEarningController::class, 'taxCertificate'])->name('statements.tax-certificate');
            Route::get('statements/{date}', [WorkerV2Controller::class, 'statement'])->where('date', '\d{4}-\d{2}-\d{2}')->name('v2.statements.show');
            Route::get('ratings', [WorkerV2Controller::class, 'ratings'])->name('v2.ratings');
            Route::get('regulars', [WorkerV2Controller::class, 'regulars'])->name('v2.regulars');
            Route::get('issues/{issue}', [WorkerV2Controller::class, 'issueShow'])->name('v2.issues.show');
            Route::post('issues/{issue}/reply', [WorkerV2Controller::class, 'issueReply'])->name('v2.issues.reply');
            Route::post('sos', [WorkerAppFeaturesController::class, 'sos'])->name('sos');
            Route::get('performance', [WorkerAppFeaturesController::class, 'performance'])->name('performance');
            Route::get('bonus-progress', [WorkerAppFeaturesController::class, 'bonusProgress'])->name('bonus-progress');
            Route::get('red-cards', [WorkerAppFeaturesController::class, 'redCards'])->name('red-cards');
            Route::post('availability/offline', [WorkerAvailabilityController::class, 'goOffline'])->name('availability.offline');
            Route::post('location', [WorkerAvailabilityController::class, 'updateLocation'])
                ->middleware('throttle:worker-location')
                ->name('location.update');

            Route::get('offers', [WorkerOfferController::class, 'index'])->name('offers.index');
            Route::post('offers/{offer}/accept', [WorkerOfferController::class, 'accept'])->name('offers.accept');
            Route::post('offers/{offer}/decline', [WorkerOfferController::class, 'decline'])->name('offers.decline');

            Route::get('bookings', [WorkerJobController::class, 'index'])->name('bookings.index');
            Route::get('bookings/{booking}', [WorkerJobController::class, 'show'])->name('bookings.show');
            Route::post('bookings/{booking}/arriving', [WorkerJobController::class, 'arriving'])->name('bookings.arriving');
            Route::post('bookings/{booking}/arrived', [WorkerJobController::class, 'arrived'])->name('bookings.arrived');
            Route::post('bookings/{booking}/start', [WorkerJobController::class, 'start'])->name('bookings.start');
            Route::post('bookings/{booking}/complete', [WorkerJobController::class, 'complete'])->name('bookings.complete');
            Route::post('bookings/{booking}/rating', [BookingReviewController::class, 'storeByWorker'])->name('bookings.rating');
            Route::post('bookings/{booking}/call', [BookingCallController::class, 'call'])->name('bookings.call');
            Route::post('bookings/{booking}/start-code/refresh', [WorkerV2Controller::class, 'startCodeRefresh'])->name('bookings.start-code-refresh');

            Route::get('shifts', [WorkerShiftController::class, 'index'])->name('shifts.index');
            Route::post('shifts/{shift}/check-in', [WorkerShiftController::class, 'checkIn'])->name('shifts.check-in');
            Route::post('shifts/{shift}/check-out', [WorkerShiftController::class, 'checkOut'])->name('shifts.check-out');
            Route::get('time-off', [WorkerShiftController::class, 'timeOffRequests'])->name('shifts.time-off.index');
            Route::post('time-off', [WorkerShiftController::class, 'requestTimeOff'])->name('shifts.time-off.store');

            Route::get('earnings', [WorkerEarningController::class, 'earnings'])->name('earnings.index');
            Route::get('payouts', [WorkerEarningController::class, 'payouts'])->name('payouts.index');
            Route::get('payouts/{payout}', [WorkerEarningController::class, 'showPayout'])->name('payouts.show');
            Route::get('payout-accounts', [WorkerEarningController::class, 'payoutAccounts'])->name('payout-accounts.index');
            Route::post('payout-accounts', [WorkerEarningController::class, 'storePayoutAccount'])->name('payout-accounts.store');
            Route::patch('payout-accounts/{account}', [WorkerEarningController::class, 'updatePayoutAccount'])->name('payout-accounts.update');
            Route::delete('payout-accounts/{account}', [WorkerEarningController::class, 'destroyPayoutAccount'])->name('payout-accounts.destroy');
            Route::get('emergency-contacts', [EmergencyContactController::class, 'index'])->name('emergency-contacts.index');
            Route::post('emergency-contacts', [EmergencyContactController::class, 'store'])->name('emergency-contacts.store');
            Route::patch('emergency-contacts/{contact}', [EmergencyContactController::class, 'update'])->name('emergency-contacts.update');
            Route::delete('emergency-contacts/{contact}', [EmergencyContactController::class, 'destroy'])->name('emergency-contacts.destroy');
        });
    });
});
