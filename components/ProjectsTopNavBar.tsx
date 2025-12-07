"use client";

import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";

export const ProjectsTopNavBar = () => {
    const pathname = usePathname();
    const isProjectsPage = pathname === "/projects";
    const isUpgradePage = pathname === "/projects/upgrade";

    return (
        <div className="flex justify-between w-full items-center pb-6">
            <Link href="/" className="text-2xl font-bold">TicketGrid</Link>
            <SignedIn>
                <div className="flex gap-2">
                    {/* <Link href="/projects"><Button variant="outline">Projects</Button></Link> */}
                    <UserButton />
                </div>
            </SignedIn>
            <SignedOut>
                <SignInButton><Button variant="outline">Sign In</Button></SignInButton>
            </SignedOut>
        </div>
    );
};