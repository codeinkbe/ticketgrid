"use client";

import { useTicketStore } from "@/stores/ticketStore";
import { TicketGridGood } from "./TicketGridGood";
import { TicketGridOk } from "./TicketGridOk";
import { TicketGridBad } from "./TicketGridBad";
import { TicketGridNew } from "./TicketGridNew";

export const TicketGrid = () => {
    const { openTickets } = useTicketStore();
    return (
        <div className="grid grid-cols-4 gap-4 p-6 bg-gray-100 rounded-lg">
            <TicketGridNew tickets={openTickets.filter((ticket) => ticket.type === "new")} />
            <TicketGridGood tickets={openTickets.filter((ticket) => ticket.type === "good")} />
            <TicketGridOk tickets={openTickets.filter((ticket) => ticket.type === "ok")} />
            <TicketGridBad tickets={openTickets.filter((ticket) => ticket.type === "bad")} />
        </div>
    )
}