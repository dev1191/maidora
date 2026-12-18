<?php

use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Content\Models\Blog;
use App\Domain\Content\Models\CmsPage;
use App\Domain\Content\Models\ContactSubmission;
use App\Domain\Content\Models\Faq;
use Illuminate\Support\Facades\RateLimiter;
use Inertia\Testing\AssertableInertia as Assert;

test('public website informational pages render cleanly without authentication', function () {
    Faq::factory()->create(['is_published' => true]);
    CmsPage::factory()->create(['slug' => 'privacy-policy', 'is_published' => true]);
    CmsPage::factory()->create(['slug' => 'terms', 'is_published' => true]);
    CmsPage::factory()->create(['slug' => 'cancellation-policy', 'is_published' => true]);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('website/home')
            ->where('name', 'Maidora'),
        );

    $this->get(route('website.about'))->assertOk();
    $this->get(route('website.services'))->assertOk();
    $this->get(route('website.how-it-works'))->assertOk();
    $this->get(route('website.faq'))->assertOk();
    $this->get(route('website.contact'))->assertOk();
    $this->get(route('website.privacy'))->assertOk();
    $this->get(route('website.terms'))->assertOk();
    $this->get(route('website.cancellation'))->assertOk();
});

test('blog index returns published posts as a paginator payload', function () {
    Blog::factory()->create([
        'title' => 'Cleaning tips',
        'status' => 'published',
        'published_at' => now(),
    ]);
    Blog::factory()->create([
        'title' => 'Draft post',
        'status' => 'draft',
    ]);

    $this->get(route('website.blog.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('website/blog/index')
            ->has('blogs.data', 1)
            ->where('blogs.data.0.title', 'Cleaning tips')
            ->where('blogs.current_page', 1)
            ->where('blogs.total', 1),
        );
});

test('blog index paginates published posts', function () {
    Blog::factory()->count(16)->create([
        'status' => 'published',
        'published_at' => now(),
    ]);

    $this->get(route('website.blog.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('website/blog/index')
            ->has('blogs.data', 15)
            ->where('blogs.current_page', 1)
            ->where('blogs.last_page', 2)
            ->where('blogs.total', 16)
            ->has('blogs.links', 4),
        );

    $this->get(route('website.blog.index', ['page' => 2]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('website/blog/index')
            ->has('blogs.data', 1)
            ->where('blogs.current_page', 2)
            ->where('blogs.last_page', 2),
        );
});

test('unpublished legal pages return 404', function () {
    CmsPage::factory()->create(['slug' => 'privacy-policy', 'is_published' => false]);

    $this->get(route('website.privacy'))->assertNotFound();
});

test('sitemap lists public pages and only published legal pages and active services', function () {
    $activeCategory = ServiceCategory::factory()->create();
    $inactiveCategory = ServiceCategory::factory()->create(['active' => false]);

    Service::factory()->for($activeCategory, 'category')->create([
        'slug' => 'active-service',
        'updated_at' => '2026-06-03 12:00:00',
    ]);
    Service::factory()->for($activeCategory, 'category')->create([
        'slug' => 'inactive-service',
        'active' => false,
    ]);
    Service::factory()->for($inactiveCategory, 'category')->create([
        'slug' => 'inactive-category-service',
    ]);
    CmsPage::factory()->create([
        'slug' => 'privacy-policy',
        'is_published' => true,
        'updated_at' => '2026-05-02 12:00:00',
    ]);
    CmsPage::factory()->create([
        'slug' => 'terms',
        'is_published' => false,
    ]);

    $response = $this->get(route('website.sitemap'));
    $baseUrl = rtrim((string) config('app.url'), '/');
    $xml = simplexml_load_string($response->getContent());

    $response->assertOk()
        ->assertHeader('content-type', 'application/xml; charset=UTF-8')
        ->assertSee($baseUrl.route('home', [], false), false)
        ->assertSee($baseUrl.route('website.services', [], false), false)
        ->assertSee($baseUrl.route('website.privacy', [], false), false)
        ->assertSee($baseUrl.route('website.services.show', ['slug' => 'active-service'], false), false)
        ->assertSee('<lastmod>2026-06-03</lastmod>', false)
        ->assertSee('<lastmod>2026-05-02</lastmod>', false)
        ->assertDontSee('inactive-service', false)
        ->assertDontSee('inactive-category-service', false)
        ->assertDontSee($baseUrl.route('website.terms', [], false), false);

    expect($xml)->toBeInstanceOf(SimpleXMLElement::class);
});

test('robots text points crawlers to the configured sitemap URL', function () {
    config(['app.url' => 'https://maidora.example']);

    $this->get('/robots.txt')
        ->assertOk()
        ->assertHeader('content-type', 'text/plain; charset=UTF-8')
        ->assertSee('Sitemap: https://maidora.example/sitemap.xml');
});

test('contact form stores submission and rejects honeypot spam', function () {
    $response = $this->post(route('website.contact.store'), [
        'name' => 'Asha Sharma',
        'email' => 'asha@example.com',
        'subject' => 'Coverage inquiry',
        'message' => 'Do you serve Patan area for weekly home cleaning?',
        'company_website' => '',
    ]);

    $response->assertRedirect();
    $response->assertSessionHasNoErrors();

    expect(ContactSubmission::query()->where('email', 'asha@example.com')->exists())->toBeTrue();

    $spam = $this->post(route('website.contact.store'), [
        'name' => 'Bot',
        'email' => 'bot@example.com',
        'subject' => 'Spam',
        'message' => 'Buy links now from our site.',
        'company_website' => 'https://spam.example.com',
    ]);

    $spam->assertSessionHasErrors('company_website');
    expect(ContactSubmission::query()->where('email', 'bot@example.com')->exists())->toBeFalse();
});

test('contact form is rate limited', function () {
    RateLimiter::increment(md5('contact-submit'.'contact:127.0.0.1'), amount: 5);

    $response = $this->post(route('website.contact.store'), [
        'name' => 'Test',
        'email' => 'test@example.com',
        'subject' => 'Subject',
        'message' => 'This is a valid message body.',
    ]);

    $response->assertTooManyRequests();
});
