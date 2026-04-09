import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Format a dollar amount with commas for 4+ figures, e.g. 1234.5 → "1,234.50" */
export function fmtDollar(value: number, decimals = 2): string {
  return Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Format with sign prefix: +$1,234.50 or -$1,234.50 */
export function fmtPnl(value: number, decimals = 2): string {
  const sign = value >= 0 ? "+" : "-";
  return `${sign}$${fmtDollar(value, decimals)}`;
}
