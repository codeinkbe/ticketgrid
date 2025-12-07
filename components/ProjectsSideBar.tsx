import Link from "next/link"
import { Button } from "./ui/button"

export const ProjectsSideBar = () => {
    return (
        <div className="w-64 h-full bg-gray-100 p-4 flex flex-col gap-6 justify-between">
            <div className="flex gap-6">
                <Link
                    href="/tickets"
                    className="hover:text-amber-600 transition-colors"
                >
                   Tickets Overview
                </Link>
            </div>
                <Link
                    href="/tickets/upgrade"
                >
                    <Button variant="buy" className="w-full">Upgrade</Button>
                </Link>
        </div>
    )
}