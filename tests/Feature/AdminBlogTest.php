<?php

use App\Domain\Content\Models\Blog;
use App\Domain\Identity\Support\PermissionCatalog;

test('authorized staff can manage blog posts', function () {
    $agent = createStaffUser(PermissionCatalog::ROLE_SUPPORT_AGENT);
    $blog = Blog::factory()->create([
        'title' => 'Original Title',
        'slug' => 'original-title',
    ]);

    $this->actingAs($agent)
        ->get(route('admin.blogs.index'))
        ->assertOk();

    $this->actingAs($agent)
        ->get(route('admin.blogs.edit', $blog))
        ->assertOk();

    $this->actingAs($agent)
        ->put(route('admin.blogs.update', $blog), [
            'title' => 'Updated Title',
            'slug' => 'updated-title',
            'excerpt' => 'Updated excerpt',
            'content' => 'Updated content',
            'featured_image' => null,
            'category' => 'News',
            'status' => 'draft',
            'published_at' => null,
        ])
        ->assertRedirect();

    $freshBlog = $blog->fresh();

    expect($freshBlog->title)->toBe('Updated Title');
    expect($freshBlog->status)->toBe('draft');

    $this->actingAs($agent)
        ->delete(route('admin.blogs.destroy', $blog))
        ->assertRedirect();

    expect(Blog::query()->find($blog->id))->toBeNull();
});

test('staff without content permission cannot manage blog posts', function () {
    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);
    $blog = Blog::factory()->create();

    $this->actingAs($dispatcher)
        ->get(route('admin.blogs.index'))
        ->assertForbidden();

    $this->actingAs($dispatcher)
        ->get(route('admin.blogs.edit', $blog))
        ->assertForbidden();
});
