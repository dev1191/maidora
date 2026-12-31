<?php

declare(strict_types=1);

namespace App\Queries;

use App\Domain\Support\Models\BookingIssue;
use App\Domain\Support\Models\SupportTicketMessage;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<BookingIssue> */
class IssueListQuery extends ListQuery
{
    /**
     * @return Builder<BookingIssue>
     */
    protected function baseQuery(Request $request): Builder
    {
        return BookingIssue::query()
            ->with([
                'booking:id,booking_number,status',
                'reporter:id,name,phone',
                'worker:id,display_name,worker_code',
                'refund:id,refund_reference,status,amount',
                'payout:id,payout_number,status,net_minor,currency',
                'ticket.messages.sender:id,name',
                'ticket.messages.sender.media',
            ]);
    }

    /**
     * @return array<int, AllowedFilter|string>
     */
    protected function allowedFilters(): array
    {
        return [
            AllowedFilter::callback('status', function (Builder $query, mixed $value): void {
                $status = trim((string) $value);
                if ($status !== '' && $status !== 'all') {
                    $query->where('status', $status);
                }
            }),
        ];
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'created_at'];
    }

    protected function defaultSort(): string
    {
        return '-id';
    }

    /**
     * @param  BookingIssue  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'issue_number' => $model->issue_number,
            'booking_id' => $model->booking_id,
            'booking_number' => $model->booking?->booking_number,
            'reporter_name' => $model->reporter->name ?? $model->reporter->phone ?? 'User',
            'worker_name' => $model->worker?->display_name,
            'category' => $model->category,
            'severity' => $model->severity->value,
            'status' => $model->status->value,
            'title' => $model->title,
            'description' => $model->description,
            'hold_payout' => $model->hold_payout,
            'refund' => $model->refund ? [
                'id' => $model->refund->id,
                'refund_reference' => $model->refund->refund_reference,
                'status' => $model->refund->status->value,
            ] : null,
            'payout' => $model->payout ? [
                'id' => $model->payout->id,
                'payout_number' => $model->payout->payout_number,
                'status' => $model->payout->status->value,
            ] : null,
            'resolution_notes' => $model->resolution_notes,
            'created_at_formatted' => format_datetime($model->created_at),
            'ticket' => $model->ticket ? [
                'id' => $model->ticket->id,
                'ticket_number' => $model->ticket->ticket_number,
                'status' => $model->ticket->status->value,
                'messages' => $model->ticket->messages->map(fn (SupportTicketMessage $msg): array => [
                    'id' => $msg->id,
                    'sender_name' => $msg->sender->name ?? 'User',
                    'sender_avatar' => $msg->sender?->avatar,
                    'sender_role' => $msg->sender_role,
                    'body' => $msg->body,
                    'is_internal_note' => $msg->is_internal_note,
                    'created_at_formatted' => format_datetime($msg->created_at),
                ])->values()->all(),
            ] : null,
        ];
    }
}
