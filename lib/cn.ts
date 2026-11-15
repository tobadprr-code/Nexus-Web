import clsx, { type ClassValue } from "clsx";

/** Une clases condicionales en un solo string. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
