<?php

use Inertia\Testing\AssertableInertia as Assert;

test('renders the Inertia error page for missing routes', function () {
    $this->get('/missing-page')
        ->assertNotFound()
        ->assertInertia(fn (Assert $page): Assert => $page
            ->component('errors/error')
            ->where('status', 404));
});
