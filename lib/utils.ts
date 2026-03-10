import { clsx, type ClassValue } from 'clsx';

/**
 * Utility for conditional class names using clsx.
 * Since tailwind-merge is not present, we use clsx only for now.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
