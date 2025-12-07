import { TicketCard } from "./TicketCard"
import TicketType from "@/types/ticketType"

export const TicketGridOk = ({ tickets }: { tickets: TicketType[] }) => {
    return (
        <div className="flex flex-col gap-4 rounded-lg">
            {tickets.map((ticket) => (
                <TicketCard key={ticket.id} ticket={ticket} />
                ))}
            </div>
        );
    };