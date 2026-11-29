/** Lo que devuelve /api/kine/panel/codigos (ver lib/kine/store.ts). */
export interface Equipo {
  id: string;
  tipo: "pc" | "tablet";
  modelo: string;
  at: number;
  visto: number;
}

export interface Cliente {
  code: string;
  name: string;
  note: string;
  equipos: number;
  status: "activo" | "suspendido";
  createdAt: number;
  suspendedAt: number;
  downloads: number;
  devices: Equipo[];
}

export interface Version {
  tipo: "pc" | "tablet";
  pathname: string;
  size: number;
  uploadedAt: number;
}

export interface Versiones {
  pc: Version | null;
  tablet: Version | null;
}

const DIA_MS = 24 * 3600 * 1000;

/** "recién", "hace 3 h", "ayer", "hace 5 días", "12/10/2026" o "nunca". */
export function haceCuanto(ms: number, ahora: number): string {
  if (!ms) return "nunca";
  const min = Math.max(0, Math.floor((ahora - ms) / 60000));
  if (min < 2) return "recién";
  if (min < 60) return `hace ${min} min`;
  const horas = Math.floor(min / 60);
  if (horas < 24) return `hace ${horas} h`;
  const dias = Math.floor(horas / 24);
  if (dias === 1) return "ayer";
  if (dias < 30) return `hace ${dias} días`;
  return fecha(ms);
}

export const fecha = (ms: number): string => new Date(ms).toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" });

/** La última vez que alguno de sus equipos abrió el sistema con internet. */
export const ultimoUso = (c: Cliente): number => c.devices.reduce((max, d) => Math.max(max, d.visto), 0);

/** Días sin señales de un cliente que ya activó algún equipo (null si no activó ninguno). */
export function diasSinUso(c: Cliente, ahora: number): number | null {
  if (c.devices.length === 0) return null;
  const desde = ultimoUso(c) || Math.min(...c.devices.map((d) => d.at));
  return Math.floor((ahora - desde) / DIA_MS);
}

/** Mensaje listo para mandarle al consultorio por WhatsApp con su código. */
export function mensajeCodigo(c: Pick<Cliente, "code" | "equipos">, origen: string): string {
  const equipos = c.equipos === 1 ? "1 equipo" : `${c.equipos} equipos`;
  return [
    "¡Hola! Te paso tu código de Nexus Kine:",
    c.code,
    "",
    `1) Bajá el sistema desde ${origen}/kine/instalar (ahí elegís compu o tablet).`,
    "2) Instalalo y, la primera vez que lo abras, poné este mismo código.",
    `Sirve para ${equipos} (compus o tablets).`,
  ].join("\n");
}
