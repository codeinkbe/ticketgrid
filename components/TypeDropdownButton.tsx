import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { useTicketStore } from "@/stores/ticketStore"

export const TypeDropdownButton = ({ ticketId }: { ticketId: string }) => {
    const { setTicketType } = useTicketStore();
    return (
        <Select onValueChange={(value) => setTicketType(ticketId, value as "good" | "ok" | "bad" | "new")}>
            <SelectTrigger>
                <SelectValue placeholder="Select a type" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="good">Good</SelectItem>
                <SelectItem value="ok">Ok</SelectItem>
                <SelectItem value="bad">Bad</SelectItem>
            </SelectContent>
        </Select>
    )
}