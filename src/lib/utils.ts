import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const inr = new Intl.NumberFormat("en-IN");

/** 100000 -> "1,00,000" (Indian digit grouping). */
export function formatInr(value: number) {
  return inr.format(value);
}
