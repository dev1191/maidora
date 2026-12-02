<?php

use App\Domain\Content\Models\CmsPage;
use App\Domain\Content\Models\ContactSubmission;
use App\Domain\Content\Models\Faq;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\ContactSubmissionStatus;

test('authorized staff can manage faqs, cms pages, and contact submissions', function () {
    $agent = createStaffUser(PermissionCatalog::ROLE_SUPPORT_AGENT);
    $page = CmsPage::factory()->create(['slug' => 'privacy-policy']);
    $submission = ContactSubmission::factory()->create(['status' => ContactSubmissionStatus::New]);

    $this->actingAs($agent)
        ->get(route('admin.content.index'))
        ->assertOk();

    $this->actingAs($agent)
        ->post(route('admin.content.faqs.store'), [
            'category' => 'Booking',
            'question' => 'Do you bring supplies?',
            'answer' => 'Basic supplies can be requested as an add-on.',
            'sort_order' => 1,
        ])
        ->assertRedirect();

    $faq = Faq::query()->where('question', 'Do you bring supplies?')->first();
    expect($faq)->not->toBeNull();

    $this->actingAs($agent)
        ->put(route('admin.content.pages.update', $page), [
            'title' => 'Updated Privacy Policy',
            'meta_description' => 'Updated meta',
            'content' => 'Updated policy body.',
            'is_published' => true,
        ])
        ->assertRedirect();

    expect($page->fresh()->title)->toBe('Updated Privacy Policy');

    $this->actingAs($agent)
        ->patch(route('admin.content.submissions.update', $submission), [
            'status' => ContactSubmissionStatus::Resolved->value,
        ])
        ->assertRedirect();

    expect($submission->fresh()->status)->toBe(ContactSubmissionStatus::Resolved);

    $this->actingAs($agent)
        ->delete(route('admin.content.faqs.destroy', $faq))
        ->assertRedirect();

    expect(Faq::query()->find($faq->id))->toBeNull();
});

test('staff without content permission receive 403', function () {
    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);

    $this->actingAs($dispatcher)
        ->get(route('admin.content.index'))
        ->assertForbidden();
});
