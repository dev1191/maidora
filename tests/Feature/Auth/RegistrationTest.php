<?php

use Illuminate\Support\Facades\Route;

test('public web registration is disabled', function () {
    expect(Route::has('register'))->toBeFalse();

    $this->get('/register')->assertNotFound();
    $this->get('/admin/register')->assertNotFound();
    $this->post('/register', [])->assertNotFound();
    $this->post('/admin/register', [])->assertNotFound();
});
