<?php

namespace App\Domain\Support\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $support_ticket_id
 * @property int $sender_id
 * @property string $sender_role
 * @property string $body
 * @property bool $is_internal_note
 * @property array<int, string>|null $attachments
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class SupportTicketMessage extends Model
{
    protected $fillable = [
        'support_ticket_id',
        'sender_id',
        'sender_role',
        'body',
        'is_internal_note',
        'attachments',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_internal_note' => 'boolean',
            'attachments' => 'array',
        ];
    }

    /**
     * @return BelongsTo<SupportTicket, $this>
     */
    public function ticket(): BelongsTo
    {
        return $this->belongsTo(SupportTicket::class, 'support_ticket_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function sender(): BelongsTo
    {
        return $this->belongsTo(User::class, 'sender_id');
    }
}
