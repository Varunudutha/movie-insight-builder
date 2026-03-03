/**
 * Simple formatters for use across the application
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatConfidence(percent: number): string {
    return `${percent}%`;
}
