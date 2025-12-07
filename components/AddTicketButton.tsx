"use client";

import TicketType from "@/types/ticketType";
import { Button } from "./ui/button";
import { useTicketStore } from "@/stores/ticketStore";

export const AddTicketButton = () => {
    const { openTickets, setOpenTickets } = useTicketStore();

    const handleAddTicket = () => {
        const newId = openTickets.length + 1;   
        const newTicket: TicketType = {
            id: newId.toString(),
            title: `Ticket ${newId}`,
            description: `Ticket ${newId} description`,
            status: "open",
            type: "new",
            price: newId * 100,
            createdAt: new Date(),
            updatedAt: new Date(),
        }
        setOpenTickets([...openTickets, newTicket]);
    };

    return (
        <Button variant="default" onClick={handleAddTicket}>Add Ticket</Button>
    )
}