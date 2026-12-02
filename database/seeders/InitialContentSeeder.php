<?php

namespace Database\Seeders;

use App\Domain\Content\Models\CmsPage;
use App\Domain\Content\Models\Faq;
use Illuminate\Database\Seeder;

class InitialContentSeeder extends Seeder
{
    public function run(): void
    {
        $pages = [
            [
                'slug' => 'privacy-policy',
                'title' => 'Privacy Policy',
                'meta_description' => 'How Maidora collects, stores, and protects customer and worker personal information.',
                'content' => "## Overview\n\nMaidora collects only the information necessary to provide verified, reliable home cleaning services.\n\n## Data Usage & Retention\n\n- Phone numbers and addresses are used solely for booking verification, dispatch, and service fulfilment.\n- Worker KYC documents are stored in private, access-controlled storage and never exposed publicly.\n- Live worker location is shared only during active service travel and is not retained indefinitely.",
            ],
            [
                'slug' => 'terms',
                'title' => 'Terms & Conditions',
                'meta_description' => 'Terms of service governing Maidora bookings, platform operations, and acceptable use.',
                'content' => "## Platform Terms\n\nMaidora provides managed on-demand and scheduled home cleaning services through vetted professionals.\n\n## Bookings & Pricing\n\n- All service prices, packages, and add-ons are displayed transparently before booking confirmation.\n- Bookings are subject to service zone coverage and slot availability.",
            ],
            [
                'slug' => 'cancellation-policy',
                'title' => 'Cancellation & Refund Policy',
                'meta_description' => 'Maidora booking cancellation windows, fees, and refund destinations.',
                'content' => "## Cancellations\n\n- Free cancellation is available prior to the configured cutoff window before your scheduled start time.\n- Late cancellations or post-arrival cancellations may incur a cancellation fee under platform policy.\n\n## Refunds\n\nApproved refunds may be credited to the original payment method or your Maidora customer wallet, depending on payment type and preference.",
            ],
            [
                'slug' => 'account-deletion',
                'title' => 'Account Deletion',
                'meta_description' => 'How to request permanent deletion of your Maidora account and associated personal data.',
                'content' => "## Requesting Account Deletion\n\nYou can request permanent deletion of your Maidora account directly from your profile settings in the app or by contacting our support team through the Contact page.\n\n## What Gets Deleted\n\n- Your profile details, saved addresses, notification preferences, and active session tokens are permanently deleted or anonymized once your request is processed.\n- Active or pending bookings must be completed or cancelled before account deletion can be finalized.\n\n## Data Retained for Legal & Financial Compliance\n\n- Completed booking invoices, payment transactions, and tax or audit records may be retained for the minimum period required by applicable law.",
            ],
        ];

        foreach ($pages as $page) {
            CmsPage::query()->updateOrCreate(
                ['slug' => $page['slug']],
                [
                    'title' => $page['title'],
                    'meta_description' => $page['meta_description'],
                    'content' => $page['content'],
                    'is_published' => true,
                    'published_at' => now(),
                ],
            );
        }

        $faqs = [
            [
                'category' => 'Booking',
                'question' => 'How quickly can I book a cleaning professional?',
                'answer' => 'Choose Instant Booking for immediate dispatch of nearby online professionals, or select a future Scheduled slot that fits your day.',
                'sort_order' => 1,
            ],
            [
                'category' => 'Safety',
                'question' => 'Are Maidora cleaning professionals verified?',
                'answer' => 'Yes. Every worker completes identity verification, document review, and service eligibility approval before receiving any job offer.',
                'sort_order' => 2,
            ],
            [
                'category' => 'Pricing',
                'question' => 'How is the service price calculated?',
                'answer' => 'You receive a complete price breakdown—including base package, add-ons, taxes, and any applicable discounts—before confirming your booking.',
                'sort_order' => 3,
            ],
            [
                'category' => 'Support',
                'question' => 'What if I need to cancel or report an issue?',
                'answer' => 'You can cancel from the customer mobile app under our cancellation policy or raise a support issue directly from your booking detail screen.',
                'sort_order' => 4,
            ],
        ];

        foreach ($faqs as $faq) {
            Faq::query()->updateOrCreate(
                ['question' => $faq['question']],
                [
                    'category' => $faq['category'],
                    'answer' => $faq['answer'],
                    'sort_order' => $faq['sort_order'],
                    'is_published' => true,
                ],
            );
        }
    }
}
