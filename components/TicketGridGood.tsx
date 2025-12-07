import TicketType from "@/types/ticketType"
import { TicketCard } from "./TicketCard"

export const TicketGridGood = ({ tickets }: { tickets: TicketType[] }) => {
    return (
        <div className="flex flex-col gap-4 rounded-lg">
            {tickets.map((ticket) => (
                <TicketCard key={ticket.id} ticket={ticket} />
            ))}
        </div>
    )
}