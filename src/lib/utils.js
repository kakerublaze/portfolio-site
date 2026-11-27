import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Only http(s), mailto and same-site links survive; blocks javascript:/data: hrefs from the DB.
export function safeUrl(url) {
  if (typeof url !== "string" || !url) return undefined;
  try {
    const { protocol } = new URL(url, "https://taher-dodia.web.app");
    return ["http:", "https:", "mailto:"].includes(protocol) ? url : undefined;
  } catch {
    return undefined;
  }
}
