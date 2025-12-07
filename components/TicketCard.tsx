"use client";

import TicketType from "@/types/ticketType"
import { Button } from "./ui/button";
import { TicketIcon } from "lucide-react";
import { TypeDropdownButton } from "./TypeDropdownButton";
import { useRouter } from "next/navigation";
import { getTicketTypeColor } from "@/lib/utils";

export const TicketCard = ({ ticket }: { ticket: TicketType }) => {
    const router = useRouter();
    // const handleDelete = () => {
    //     setOpenTickets(openTickets.filter((t) => t.id !== ticket.id));
    // }

    const handleOpenTicket = () => {
        console.log("Open ticket", ticket.id);
        router.push(`/tickets/${ticket.id}`);
    }

    return (
        <div className="bg-white rounded-lg shadow-md flex flex-row">
            <div className={`${getTicketTypeColor(ticket.type)} w-10 h-full rounded-l-lg flex items-center justify-center`}>
                <TicketIcon className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col gap-2 p-2">
                <h2 className="text-lg font-bold">{ticket.title}</h2>
                <p className="text-sm text-gray-500">{ticket.description}</p>
                <Button variant="outline" onClick={handleOpenTicket}>Open Ticket</Button>
                <TypeDropdownButton ticketId={ticket.id} />
            </div>
        </div>
    )
}