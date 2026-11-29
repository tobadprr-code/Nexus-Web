import { randomInt } from "node:crypto";

/** Letras y números de los códigos, sin los que se confunden al dictarlos (0/O, 1/I/L). */
export const CODE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export const CODE_PREFIX = "KINE";
const GROUP = 4;

/** Máximo de equipos (compus y tablets) por código: un consultorio grande. */
export const MAX_EQUIPOS = 20;

/** En qué corre Nexus Kine: la compu (Windows) o la tablet (Android). */
export type Tipo = "pc" | "tablet";

function randomGroup(): string {
  let out = "";
  for (let i = 0; i < GROUP; i++) out += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  return out;
}

/** Código nuevo, por ejemplo "KINE-7K3P-9QXA" (31^8 combinaciones). */
export function newCode(): string {
  return `${CODE_PREFIX}-${randomGroup()}-${randomGroup()}`;
}

/**
 * Lo que escribió la persona → "KINE-XXXX-XXXX", o null si no puede ser un código.
 * Acepta minúsculas, espacios, sin guiones y con o sin "KINE" adelante.
 */
export function normalizeCode(input: unknown): string | null {
  if (typeof input !== "string" || input.length > 40) return null;
  const raw = input.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const body = raw.startsWith(CODE_PREFIX) ? raw.slice(CODE_PREFIX.length) : raw;
  if (body.length !== GROUP * 2) return null;
  for (const ch of body) if (!CODE_ALPHABET.includes(ch)) return null;
  return `${CODE_PREFIX}-${body.slice(0, GROUP)}-${body.slice(GROUP)}`;
}

/** La clave del equipo que muestra Kine: 16 caracteres hexadecimales (con o sin guiones). */
export function normalizeDevice(input: unknown): string | null {
  if (typeof input !== "string" || input.length > 40) return null;
  const d = input.toLowerCase().replace(/[\s-]/g, "");
  return /^[0-9a-f]{16}$/.test(d) ? d : null;
}

/** Para mostrarla: "ABCD-EF01-2345-6789". */
export function formatDevice(device: string): string {
  return (device.toUpperCase().match(/.{1,4}/g) ?? [device.toUpperCase()]).join("-");
}

export function parseTipo(input: unknown): Tipo | null {
  return input === "pc" || input === "tablet" ? input : null;
}

/** Texto libre para mostrar (nombre, nota, modelo): sin caracteres de control ni < >, recortado. */
export function cleanText(input: unknown, max: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001f\u007f<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/** Cantidad de equipos que incluye el código: entero de 1 a [MAX_EQUIPOS]. */
export function parseEquipos(input: unknown): number | null {
  const n = typeof input === "number" ? input : typeof input === "string" && input.trim() !== "" ? Number(input) : NaN;
  return Number.isInteger(n) && n >= 1 && n <= MAX_EQUIPOS ? n : null;
}
