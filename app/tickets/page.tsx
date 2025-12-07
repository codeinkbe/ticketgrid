import { ProjectsTopNavBar } from "@/components/ProjectsTopNavBar";
import { AddTicketButton } from "@/components/AddTicketButton";
import { TicketGrid } from "@/components/TicketGrid";

export default function ProjectsPage() {
    return (
        <div>
            <ProjectsTopNavBar />
            <AddTicketButton />
            <TicketGrid />
        </div>
    )
}
// interface TicketType {
//     id: string;
//     title: string;
//     description: string;
//     status: "open" | "assigned" | "resolved";
//     type: "bug" | "feature" | "task";
//     price: number;
//     createdAt: Date;
//     updatedAt: Date;
// }

// export default TicketType;Vkkk