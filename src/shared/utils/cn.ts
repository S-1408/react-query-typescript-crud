import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// clsx - combine the classes conditionally 
// tailwind-merge - Removes conflitcing taillwind classes
//   example cn("p-4","p-6") result= "p-6" insated of p-4 p-6