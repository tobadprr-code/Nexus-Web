import type { Tipo } from "./codes.ts";

/**
 * Los instaladores de Nexus Kine en Vercel Blob. Sin nada del servidor: lo usan las rutas y también
 * el panel en el navegador (para subir un instalador nuevo).
 */
export const FILE_NAME: Record<Tipo, string> = { pc: "NexusKine-Setup.exe", tablet: "NexusKine-Tablet.apk" };

export const CONTENT_TYPE: Record<Tipo, string> = {
  pc: "application/vnd.microsoft.portable-executable",
  tablet: "application/vnd.android.package-archive",
};

/** Tope de tamaño de un instalador (el .exe pesa ~40 MB y el APK ~18 MB). */
export const MAX_FILE_BYTES = 400 * 1024 * 1024;

const PATHNAME_RE = /^kine\/(pc|tablet)\/(\d{8}-\d{6})\/(NexusKine-Setup\.exe|NexusKine-Tablet\.apk)$/;

/** Dónde se guarda cada instalador: kine/pc/20261128-175210/NexusKine-Setup.exe */
export function newPathname(tipo: Tipo, at: Date): string {
  const p = (n: number): string => String(n).padStart(2, "0");
  const stamp = `${at.getUTCFullYear()}${p(at.getUTCMonth() + 1)}${p(at.getUTCDate())}-${p(at.getUTCHours())}${p(at.getUTCMinutes())}${p(at.getUTCSeconds())}`;
  return `kine/${tipo}/${stamp}/${FILE_NAME[tipo]}`;
}

/** El tipo de un pathname de instalador, o null si no es uno de los nuestros. */
export function tipoOfPathname(pathname: unknown): Tipo | null {
  if (typeof pathname !== "string") return null;
  const m = PATHNAME_RE.exec(pathname);
  if (!m) return null;
  const tipo = m[1] as Tipo;
  return m[3] === FILE_NAME[tipo] ? tipo : null;
}
