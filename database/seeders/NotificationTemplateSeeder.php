<?php

namespace Database\Seeders;

use App\Domain\Notification\Models\NotificationTemplate;
use Illuminate\Database\Seeder;

class NotificationTemplateSeeder extends Seeder
{
    public function run(): void
    {
        $templates = [
            [
                'key' => 'otp.verification',
                'name' => 'OTP Verification',
                'channel' => 'email',
                'subject' => 'Your {{app_name}} verification code: {{otp_code}}',
                'body' => "Hi {{user_name}},\n\nUse the verification code {{otp_code}} to complete your sign-in. It expires in {{expires_in}} minutes.\n\nIf you did not request this code, you can safely ignore this message.",
                'variables' => ['app_name', 'user_name', 'otp_code', 'expires_in'],
                'is_active' => true,
            ],
            [
                'key' => 'booking.confirmed',
                'name' => 'Booking Confirmed',
                'channel' => 'email',
                'subject' => 'Booking #{{booking_number}} confirmed',
                'body' => "Hi {{customer_name}},\n\nYour booking #{{booking_number}} for {{service_name}} on {{scheduled_at}} is confirmed.\n\nTotal: {{total_amount}}\nAddress: {{address}}",
                'variables' => ['customer_name', 'booking_number', 'service_name', 'scheduled_at', 'total_amount', 'address'],
                'is_active' => true,
            ],
            [
                'key' => 'booking.cancelled',
                'name' => 'Booking Cancelled',
                'channel' => 'email',
                'subject' => 'Booking #{{booking_number}} cancelled',
                'body' => "Hi {{customer_name}},\n\nYour booking #{{booking_number}} has been cancelled.\nReason: {{reason}}",
                'variables' => ['customer_name', 'booking_number', 'reason'],
                'is_active' => true,
            ],
            [
                'key' => 'worker.offer_received',
                'name' => 'Worker Job Offer',
                'channel' => 'push',
                'subject' => 'New job offer #{{booking_number}}',
                'body' => 'New {{service_name}} job near {{area}} for {{scheduled_at}}. Payout: {{worker_payout}}.',
                'variables' => ['booking_number', 'service_name', 'area', 'scheduled_at', 'worker_payout'],
                'is_active' => true,
            ],
            [
                'key' => 'payout.settled',
                'name' => 'Payout Settled',
                'channel' => 'in_app',
                'subject' => 'Payout of {{amount}} settled',
                'body' => 'Your payout of {{amount}} (Ref: {{reference}}) has been settled to your account.',
                'variables' => ['amount', 'reference'],
                'is_active' => true,
            ],
            [
                'key' => 'booking.completed',
                'name' => 'Booking Completed',
                'channel' => 'email',
                'subject' => 'Booking #{{booking_number}} completed',
                'body' => "Hi {{customer_name}},\n\nYour {{service_name}} booking #{{booking_number}} is now complete. Total paid: {{total_amount}}.\n\nWe would love your feedback!",
                'variables' => ['customer_name', 'booking_number', 'service_name', 'total_amount'],
                'is_active' => true,
            ],
            [
                'key' => 'booking.rescheduled',
                'name' => 'Booking Rescheduled',
                'channel' => 'email',
                'subject' => 'Booking #{{booking_number}} rescheduled',
                'body' => "Hi {{customer_name}},\n\nYour booking #{{booking_number}} for {{service_name}} has been rescheduled to {{scheduled_at}}.",
                'variables' => ['customer_name', 'booking_number', 'service_name', 'scheduled_at'],
                'is_active' => true,
            ],
            [
                'key' => 'payment.received',
                'name' => 'Payment Received',
                'channel' => 'email',
                'subject' => 'Payment receipt for booking #{{booking_number}}',
                'body' => "Hi {{customer_name}},\n\nWe received your payment of {{amount}} for booking #{{booking_number}} (Ref: {{reference}}).",
                'variables' => ['customer_name', 'booking_number', 'amount', 'reference'],
                'is_active' => true,
            ],
            [
                'key' => 'refund.processed',
                'name' => 'Refund Processed',
                'channel' => 'email',
                'subject' => 'Refund of {{amount}} processed',
                'body' => "Hi {{customer_name}},\n\nA refund of {{amount}} for booking #{{booking_number}} has been processed (Ref: {{reference}}).",
                'variables' => ['customer_name', 'booking_number', 'amount', 'reference'],
                'is_active' => true,
            ],
            [
                'key' => 'worker.approved',
                'name' => 'Worker Account Approved',
                'channel' => 'email',
                'subject' => 'Welcome to {{app_name}} — your worker account is approved',
                'body' => "Hi {{worker_name}},\n\nCongratulations! Your worker profile has been verified and approved. You can now go online and accept job offers.",
                'variables' => ['app_name', 'worker_name'],
                'is_active' => true,
            ],
            [
                'key' => 'worker.rejected',
                'name' => 'Worker Verification Update',
                'channel' => 'email',
                'subject' => 'Action needed on your {{app_name}} worker application',
                'body' => "Hi {{worker_name}},\n\nYour worker verification could not be approved at this time.\nReason: {{reason}}",
                'variables' => ['app_name', 'worker_name', 'reason'],
                'is_active' => true,
            ],
            [
                'key' => 'otp.sms',
                'name' => 'OTP Verification (SMS)',
                'channel' => 'sms',
                'subject' => null,
                'body' => 'Your {{app_name}} verification code is {{otp_code}}. Valid for {{expires_in}} minutes.',
                'variables' => ['app_name', 'otp_code', 'expires_in'],
                'is_active' => true,
            ],
            [
                'key' => 'worker.offer_sms',
                'name' => 'Worker Job Offer (SMS Fallback)',
                'channel' => 'sms',
                'subject' => null,
                'body' => '{{app_name}}: New {{service_name}} job #{{booking_number}} near {{area}} on {{scheduled_at}}. Open the app to respond.',
                'variables' => ['app_name', 'service_name', 'booking_number', 'area', 'scheduled_at'],
                'is_active' => true,
            ],
            [
                'key' => 'booking.confirmed_push',
                'name' => 'Booking Confirmed (Push)',
                'channel' => 'push',
                'subject' => 'Booking #{{booking_number}} confirmed',
                'body' => 'Your {{service_name}} booking is confirmed for {{scheduled_at}}.',
                'variables' => ['booking_number', 'service_name', 'scheduled_at'],
                'is_active' => true,
            ],
            [
                'key' => 'booking.worker_assigned_push',
                'name' => 'Worker Assigned (Push)',
                'channel' => 'push',
                'subject' => 'Professional assigned',
                'body' => '{{worker_name}} has been assigned to your booking #{{booking_number}}.',
                'variables' => ['worker_name', 'booking_number'],
                'is_active' => true,
            ],
            [
                'key' => 'booking.started_push',
                'name' => 'Service Started (Push)',
                'channel' => 'push',
                'subject' => 'Service started',
                'body' => '{{worker_name}} has started your {{service_name}} booking #{{booking_number}}.',
                'variables' => ['worker_name', 'service_name', 'booking_number'],
                'is_active' => true,
            ],
            [
                'key' => 'booking.completed_push',
                'name' => 'Service Completed (Push)',
                'channel' => 'push',
                'subject' => 'Booking #{{booking_number}} completed',
                'body' => 'Your {{service_name}} service is complete. Tap to rate your experience.',
                'variables' => ['booking_number', 'service_name'],
                'is_active' => true,
            ],
            [
                'key' => 'booking.cancelled_push',
                'name' => 'Booking Cancelled (Push)',
                'channel' => 'push',
                'subject' => 'Booking #{{booking_number}} cancelled',
                'body' => 'Your booking #{{booking_number}} has been cancelled.',
                'variables' => ['booking_number'],
                'is_active' => true,
            ],
            [
                'key' => 'payout.settled_push',
                'name' => 'Payout Settled (Push)',
                'channel' => 'push',
                'subject' => 'Payout of {{amount}} sent',
                'body' => 'Your payout of {{amount}} (Ref: {{reference}}) has been settled.',
                'variables' => ['amount', 'reference'],
                'is_active' => true,
            ],
        ];

        foreach ($templates as $template) {
            NotificationTemplate::query()->updateOrCreate(
                ['key' => $template['key']],
                $template,
            );
        }
    }
}
