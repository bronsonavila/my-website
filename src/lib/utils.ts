import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Joins the last two words with a no-break space, so a paragraph never ends on one word alone.
export function noWidow(text: string): string {
  return text.replace(/\s+(\S+)\s*$/, '\u00a0$1')
}
