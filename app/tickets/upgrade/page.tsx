import { PricingTable } from "@clerk/nextjs";
import { ProjectsTopNavBar } from "@/components/ProjectsTopNavBar";

export default function UpgradePage() {
    return (
        <div>
            <ProjectsTopNavBar />
            <div className="p-6 max-w-7xl mx-auto">
                <h1 className="text-2xl font-bold">Upgrade</h1>
                <div className="mt-4">
                    <PricingTable />
                </div>
            </div>
        </div>
    )
}