export type TicketMessageRow = {
    id: number;
    sender_name: string;
    sender_avatar: string | null;
    sender_role: string;
    body: string;
    is_internal_note: boolean;
    created_at_formatted: string | null;
};

export type IssueRow = {
    id: number;
    issue_number: string;
    booking_id: number;
    booking_number: string | null;
    reporter_name: string;
    worker_name: string | null;
    category: string;
    severity: string;
    status: string;
    title: string;
    description: string;
    hold_payout: boolean;
    refund: { id: number; refund_reference: string; status: string } | null;
    payout: { id: number; payout_number: string; status: string } | null;
    resolution_notes: string | null;
    created_at_formatted: string | null;
    ticket: {
        id: number;
        ticket_number: string;
        status: string;
        messages: TicketMessageRow[];
    } | null;
};
