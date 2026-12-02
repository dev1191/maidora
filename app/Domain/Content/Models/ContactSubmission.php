<?php

namespace App\Domain\Content\Models;

use App\Enums\ContactSubmissionStatus;
use Database\Factories\ContactSubmissionFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string|null $email
 * @property string|null $phone
 * @property string $subject
 * @property string $message
 * @property string|null $ip_address
 * @property ContactSubmissionStatus $status
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class ContactSubmission extends Model
{
    /** @use HasFactory<ContactSubmissionFactory> */
    use HasFactory;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'subject',
        'message',
        'ip_address',
        'status',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'status' => ContactSubmissionStatus::class,
        ];
    }

    protected static function newFactory(): ContactSubmissionFactory
    {
        return ContactSubmissionFactory::new();
    }
}
