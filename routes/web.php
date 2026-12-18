<?php

use App\Http\Controllers\Website\ContactController;
use App\Http\Controllers\Website\WebsiteController;
use Illuminate\Support\Facades\Route;

// Public informational website (no customer/worker web login or registration).
Route::get('/sitemap.xml', [WebsiteController::class, 'sitemap'])->name('website.sitemap');
Route::get('/robots.txt', [WebsiteController::class, 'robots'])->name('website.robots');
Route::get('/', [WebsiteController::class, 'home'])->name('home');
Route::get('/about', [WebsiteController::class, 'about'])->name('website.about');
Route::get('/services', [WebsiteController::class, 'services'])->name('website.services');
Route::get('/services/{slug}', [WebsiteController::class, 'serviceDetail'])->name('website.services.show');
Route::get('/pricing', [WebsiteController::class, 'pricing'])->name('website.pricing');
Route::get('/areas', [WebsiteController::class, 'areas'])->name('website.areas');
Route::get('/how-it-works', [WebsiteController::class, 'howItWorks'])->name('website.how-it-works');
Route::get('/faq', [WebsiteController::class, 'faq'])->name('website.faq');
Route::get('/contact', [WebsiteController::class, 'contact'])->name('website.contact');
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:contact-submit')
    ->name('website.contact.store');

Route::get('/blog', [WebsiteController::class, 'blogIndex'])->name('website.blog.index');
Route::get('/blog/{slug}', [WebsiteController::class, 'blogShow'])->name('website.blog.show');

Route::get('/privacy-policy', fn (WebsiteController $controller) => $controller->legal('privacy-policy'))
    ->name('website.privacy');
Route::get('/terms', fn (WebsiteController $controller) => $controller->legal('terms'))
    ->name('website.terms');
Route::get('/cancellation-policy', fn (WebsiteController $controller) => $controller->legal('cancellation-policy'))
    ->name('website.cancellation');

require __DIR__.'/settings.php';
