import { create } from "zustand";
import TicketType from "@/types/ticketType";

interface TicketStore {
    openTickets: TicketType[];
    assignedTickets: TicketType[];
    resolvedTickets: TicketType[];
    setOpenTickets: (openTickets: TicketType[]) => void;
    setAssignedTickets: (assignedTickets: TicketType[]) => void;
    setResolvedTickets: (resolvedTickets: TicketType[]) => void;
    setTicketType: (ticketId: string, type: "good" | "ok" | "bad" | "new") => void;
}

export const useTicketStore = create<TicketStore>((set) => ({
    openTickets: [],
    assignedTickets: [],
    resolvedTickets: [],
    setOpenTickets: (openTickets: TicketType[]) => set({ openTickets }),
    setAssignedTickets: (assignedTickets: TicketType[]) => set({ assignedTickets }),
    setResolvedTickets: (resolvedTickets: TicketType[]) => set({ resolvedTickets }),
    setTicketType: (ticketId: string, type: "good" | "ok" | "bad" | "new") => set((state) => ({ openTickets: state.openTickets.map((ticket) => ticket.id === ticketId ? { ...ticket, type } : ticket), assignedTickets: state.assignedTickets.map((ticket) => ticket.id === ticketId ? { ...ticket, type } : ticket), resolvedTickets: state.resolvedTickets.map((ticket) => ticket.id === ticketId ? { ...ticket, type } : ticket) })),
}));