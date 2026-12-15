import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** junta classes Tailwind com resolução de conflitos (padrão shadcn/ui). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
