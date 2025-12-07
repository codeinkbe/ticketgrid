import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getTicketTypeColor(type: "good" | "ok" | "bad" | "new") {
  switch (type) {
    case "good":
      return "bg-green-500";
    case "ok":
      return "bg-yellow-500";
    case "bad":
      return "bg-red-500";
    default:
      return "bg-gray-500";
  }
}