<?php

namespace App\Domain\Notification\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Spatie\Translatable\HasTranslations;

/**
 * @property int $id
 * @property string $key
 * @property string $name
 * @property string $channel
 * @property string|null $subject
 * @property string $body
 * @property array<int, string>|null $variables
 * @property bool $is_active
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class NotificationTemplate extends Model
{
    use HasTranslations;

    /** @var array<int, string> */
    public array $translatable = ['subject', 'body'];
    protected $fillable = [
        'key',
        'name',
        'channel',
        'subject',
        'body',
        'variables',
        'is_active',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'variables' => 'array',
            'is_active' => 'boolean',
        ];
    }

    /**
     * @param  array<string, scalar|null>  $data
     * @return array{subject: string|null, body: string}
     */
    public function render(array $data): array
    {
        $replacements = [];
        foreach ($data as $key => $value) {
            $replacements['{{'.$key.'}}'] = (string) ($value ?? '');
        }

        return [
            'subject' => $this->subject !== null ? strtr($this->subject, $replacements) : null,
            'body' => strtr($this->body, $replacements),
        ];
    }
}
