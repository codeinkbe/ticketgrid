export default function TicketPage({ params }: { params: { ticket: string } }) {
    const { ticket } = params;
    return (
        <div>
            <h1>Ticket {ticket}</h1>
        </div>
    )
}