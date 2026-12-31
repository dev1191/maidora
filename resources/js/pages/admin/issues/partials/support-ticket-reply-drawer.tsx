import { useForm } from '@inertiajs/react';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { SupportTicketRow } from './support-ticket-columns';

type Props = {
    ticket: SupportTicketRow | null;
    onClose: () => void;
};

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
                onClose();
            },
        });
    }

    return (
        <AppDrawer
            open={ticket !== null}
            onOpenChange={(open) => {
                if (!open) {
                    form.reset();
                    onClose();
                }
            }}
            title={
                ticket
                    ? `Reply · ${ticket.ticket_number}`
                    : 'Reply to Ticket'
            }
            description={ticket?.subject}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                    <Label htmlFor="ticket-reply-body">Message</Label>
                    <Textarea
                        id="ticket-reply-body"
                        rows={5}
                        placeholder="Write your reply to the customer or worker..."
                        value={form.data.body}
                        onChange={(e) => form.setData('body', e.target.value)}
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
                            form.setData('is_internal_note', checked === true)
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
        </AppDrawer>
    );
}
