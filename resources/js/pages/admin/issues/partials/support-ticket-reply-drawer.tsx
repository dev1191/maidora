import { useForm } from '@inertiajs/react';
import { MessageSquareDashed } from 'lucide-react';
import { AppAvatar } from '@/components/app-avatar';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { TicketMessageRow } from './issue-types';
import type { SupportTicketRow } from './support-ticket-columns';

type Props = {
    ticket: SupportTicketRow | null;
    onClose: () => void;
};

function MessageAvatar({ message }: { message: TicketMessageRow }) {
    return (
        <AppAvatar
            src={message.sender_avatar}
            name={message.sender_name}
            size="sm"
            className="relative z-10 shrink-0 ring-4 ring-background"
            fallbackClassName={
                message.is_internal_note
                    ? 'bg-amber-100 text-amber-900'
                    : undefined
            }
        />
    );
}

function MessageEntry({ message }: { message: TicketMessageRow }) {
    return (
        <div className="flex gap-3">
            <MessageAvatar message={message} />
            <div
                className={cn(
                    'min-w-0 flex-1 rounded-lg border p-3',
                    message.is_internal_note
                        ? 'border-amber-500/40 bg-amber-500/10'
                        : 'border-border bg-card',
                )}
            >
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-sm font-medium">
                        {message.sender_name}
                    </span>
                    <Badge variant="secondary" className="capitalize">
                        {message.sender_role}
                    </Badge>
                    {message.is_internal_note && (
                        <Badge variant="outline">Internal note</Badge>
                    )}
                    {message.created_at_formatted && (
                        <span className="ml-auto text-[11px] text-muted-foreground tabular-nums">
                            {message.created_at_formatted}
                        </span>
                    )}
                </div>
                <p className="mt-1.5 text-sm whitespace-pre-wrap">
                    {message.body}
                </p>
            </div>
        </div>
    );
}

export function SupportTicketReplyDrawer({ ticket, onClose }: Props) {
    const form = useForm({
        body: '',
        is_internal_note: false,
    });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!ticket) {
            return;
        }

        form.post(`/admin/support-tickets/${ticket.id}/reply`, {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
            },
        });
    }

    const messages = ticket?.messages ?? [];

    return (
        <AppDrawer
            open={ticket !== null}
            onOpenChange={(open) => {
                if (!open) {
                    form.reset();
                    onClose();
                }
            }}
            title={ticket ? ticket.ticket_number : 'Support ticket'}
            description={ticket?.subject}
        >
            <div className="space-y-5">
                <section
                    aria-label="Conversation history"
                    className="space-y-2.5"
                >
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                        Conversation history
                        <Badge variant="secondary">{messages.length}</Badge>
                    </h3>

                    {messages.length === 0 ? (
                        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border px-4 py-6 text-center">
                            <MessageSquareDashed className="size-5 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">
                                No replies yet. Messages from the customer or
                                worker will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="max-h-80 overflow-y-auto pr-1">
                            <div className="relative space-y-3 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-border">
                                {messages.map((msg) => (
                                    <MessageEntry key={msg.id} message={msg} />
                                ))}
                            </div>
                        </div>
                    )}
                </section>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4 border-t border-border pt-4"
                >
                    <div className="space-y-1.5">
                        <Label htmlFor="ticket-reply-body">Message</Label>
                        <Textarea
                            id="ticket-reply-body"
                            rows={5}
                            placeholder="Write your reply to the customer or worker..."
                            value={form.data.body}
                            onChange={(e) =>
                                form.setData('body', e.target.value)
                            }
                            required
                        />
                        {form.errors.body && (
                            <p className="text-xs text-destructive">
                                {form.errors.body}
                            </p>
                        )}
                    </div>

                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={form.data.is_internal_note}
                            onCheckedChange={(checked) =>
                                form.setData(
                                    'is_internal_note',
                                    checked === true,
                                )
                            }
                        />
                        Internal staff note (no push notification sent)
                    </label>

                    <div className="flex justify-end gap-2 pt-2">
                        <AppButton
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={form.processing}
                        >
                            Cancel
                        </AppButton>
                        <AppButton type="submit" disabled={form.processing}>
                            {form.data.is_internal_note
                                ? 'Save Internal Note'
                                : 'Send Reply'}
                        </AppButton>
                    </div>
                </form>
            </div>
        </AppDrawer>
    );
}
