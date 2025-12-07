interface TicketType {
    id: string;
    title: string;
    description: string;
    status: "open" | "assigned" | "resolved";
    type: "good" | "ok" | "bad" | "new";
    price: number;
    createdAt: Date;
    updatedAt: Date;
}

export default TicketType;