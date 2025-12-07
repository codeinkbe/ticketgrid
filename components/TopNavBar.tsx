"use client";

import { useSectionHook } from "@/hooks/useSectionHook";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "./ui/button";

export const TopNavBar = () => {
    const activeSection = useSectionHook();

    return (
        <header className="flex justify-between p-4 bg-amber-400/50 backdrop-blur-sm gap-2 items-center sticky top-0 z-50 w-full h-16">
            <Link href="/">TicketGrid</Link>
            <div className="flex gap-6">
                <Link
                    href="#about"
                    className={`hover:text-amber-600 transition-colors ${activeSection === "about" ? "underline" : ""}`}
                >
                    About
                </Link>
                <Link
                    href="#pricing"
                    className={`hover:text-amber-600 transition-colors ${activeSection === "pricing" ? "underline" : ""}`}
                >
                    Pricing
                </Link>
            </div>
            <SignedIn>
                <div className="flex gap-2">
                    <Link href="/tickets"><Button variant="outline">Tickets</Button></Link>
                    <UserButton  />
                </div>
            </SignedIn>
            
            <SignedOut>
                <SignInButton><Button variant="outline">Sign In</Button></SignInButton>
            </SignedOut>
        </header>
    );
};