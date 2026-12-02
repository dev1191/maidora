<?php

namespace App\Http\Controllers\Website;

use App\Domain\Content\Models\ContactSubmission;
use App\Enums\ContactSubmissionStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Website\StoreContactRequest;
use Illuminate\Http\RedirectResponse;

class ContactController extends Controller
{
    public function store(StoreContactRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        ContactSubmission::query()->create([
            'name' => $validated['name'],
            'email' => $validated['email'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'subject' => $validated['subject'],
            'message' => $validated['message'],
            'ip_address' => $request->ip(),
            'status' => ContactSubmissionStatus::New,
        ]);

        return back()->with('success', 'Thank you for reaching out. Our team will respond shortly.');
    }
}
