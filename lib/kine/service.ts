import { createHmac } from "node:crypto";
import { tipoOfPathname } from "./archivos.ts";
import { MAX_EQUIPOS, cleanText, newCode, normalizeCode, normalizeDevice, parseEquipos, parseTipo } from "./codes.ts";
import { codeTag, readLicense, signLicense, signStatus, signToken, verifyToken } from "./crypto.ts";
import type { CodeRecord, CodeStore, Version } from "./store.ts";

/** El link de descarga sirve media hora. */
export const DOWNLOAD_TOKEN_SEC = 30 * 60;
/** Tope de descargas por código (de sobra para reintentos; frena a quien lo reparta). */
export const MAX_DOWNLOADS_PER_CODE = 40;
/** La sesión del panel dura 7 días en ese celular o compu (desde el panel se puede suspender a todos). */
export const PANEL_SESSION_SEC = 7 * 24 * 3600;

/** Intentos permitidos por IP en cada ventana, para que nadie adivine códigos ni la clave. */
export const LIMITS = {
  login: { max: 5, windowSec: 15 * 60 },
  code: { max: 20, windowSec: 10 * 60 },
  download: { max: 30, windowSec: 10 * 60 },
  activate: { max: 20, windowSec: 10 * 60 },
  status: { max: 120, windowSec: 10 * 60 },
} as const;

export interface Failure {
  ok: false;
  status: number;
  error: string;
}

const fail = (status: number, error: string): Failure => ({ ok: false, status, error });

export const MSG = {
  notFound: "Ese código no existe. Fijate que esté bien escrito (por ejemplo KINE-7K3P-9QXA).",
  suspended: "Ese código está suspendido. Comunicate con Nexus Digital.",
  noDevice: "Falta la clave del equipo. La ves en Nexus Kine, en la pantalla «Activá Nexus Kine».",
  noTipo: "Elegí si es una compu o una tablet.",
  expiredLink: "El link de descarga venció. Volvé a poner tu código.",
  tooManyDownloads: "Con ese código ya se bajó el sistema muchas veces. Escribile a Nexus Digital.",
  tooMany: "Demasiados intentos. Esperá unos minutos y probá de nuevo.",
  badLicense: "Ese código de activación no es válido.",
} as const;

const nowSec = (nowMs: number): number => Math.floor(nowMs / 1000);
const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

// ---------------------------------------------------------------- instalar (descarga)

export interface DownloadCheck {
  ok: true;
  token: string;
  name: string;
}

/** Paso 1: el código existe y está activo → token para bajar el sistema (vence en media hora). */
export async function checkForDownload(store: CodeStore, secret: string, rawCode: unknown, nowMs: number): Promise<DownloadCheck | Failure> {
  const code = normalizeCode(rawCode);
  if (!code) return fail(400, MSG.notFound);
  const rec = await store.get(code);
  if (!rec) return fail(404, MSG.notFound);
  if (rec.status !== "activo") return fail(403, MSG.suspended);
  const token = signToken(secret, { k: "descarga", c: code, exp: nowSec(nowMs) + DOWNLOAD_TOKEN_SEC });
  return { ok: true, token, name: rec.name };
}

/** Paso 2: el token sigue valiendo y el código sigue activo → se cuenta la descarga. */
export async function authorizeDownload(store: CodeStore, secret: string, token: unknown, nowMs: number): Promise<{ ok: true; code: string } | Failure> {
  const data = verifyToken<{ exp: number; k?: unknown; c?: unknown }>(secret, token, nowSec(nowMs));
  if (!data || data.k !== "descarga" || typeof data.c !== "string") return fail(403, MSG.expiredLink);
  const rec = await store.get(data.c);
  if (!rec) return fail(404, MSG.notFound);
  if (rec.status !== "activo") return fail(403, MSG.suspended);
  // Se cuenta y se controla el tope de una (dos descargas a la vez no pasan el tope)
  const count = await store.countDownload(rec.code, MAX_DOWNLOADS_PER_CODE);
  if (count === -2) return fail(429, MSG.tooManyDownloads);
  if (count < 0) return fail(404, MSG.notFound);
  return { ok: true, code: rec.code };
}

// ---------------------------------------------------------------- activar un equipo

export interface Activation {
  ok: true;
  license: string;
  /** false si ese equipo ya estaba activado (no ocupó otro lugar). */
  fresh: boolean;
  equipos: number;
  used: number;
  name: string;
}

/** Si hay lugar (o ese equipo ya estaba), devuelve la licencia firmada para ese equipo. */
export async function activateDevice(
  store: CodeStore,
  privateKeyB64: string,
  input: { code: unknown; device: unknown; tipo: unknown; model: unknown },
  nowMs: number,
): Promise<Activation | Failure> {
  const code = normalizeCode(input.code);
  if (!code) return fail(400, MSG.notFound);
  const device = normalizeDevice(input.device);
  if (!device) return fail(400, MSG.noDevice);
  const tipo = parseTipo(input.tipo);
  if (!tipo) return fail(400, MSG.noTipo);
  const modelo = cleanText(input.model, 60) || (tipo === "pc" ? "Compu" : "Tablet");
  const outcome = await store.activate(code, { id: device, tipo, modelo, at: nowMs });
  if (outcome === "no-existe") return fail(404, MSG.notFound);
  if (outcome === "suspendido") return fail(403, MSG.suspended);
  const rec = await store.get(code);
  const equipos = rec?.equipos ?? 1;
  const used = rec?.devices.length ?? 0;
  if (outcome === "lleno") {
    return fail(
      409,
      `Este código ya se activó en ${plural(used, "equipo", "equipos")}, todos los que incluye. ` +
        "Si cambiaste de compu o de tablet, pedile a Nexus Digital que libere la anterior.",
    );
  }
  await store.touch(code, device, nowMs);
  const license = signLicense(privateKeyB64, device, codeTag(privateKeyB64, code), nowSec(nowMs));
  return { ok: true, license, fresh: outcome === "nuevo", equipos, used, name: rec?.name ?? "" };
}

// ---------------------------------------------------------------- estado (lo pregunta Kine cuando tiene internet)

/**
 * activo: sigue todo bien · suspendido: se suspendió desde el panel (Kine se bloquea)
 * liberado: ese equipo ya no está activado (hay que activarlo de nuevo) · desconocido: no se pudo saber (Kine no cambia nada)
 */
export type RemoteState = "activo" | "suspendido" | "liberado" | "desconocido";

/**
 * Con la licencia del equipo: anota que se usó y devuelve si el código sigue activo, con la respuesta
 * firmada ([signed]) para que Kine solo le crea a la web.
 */
export async function checkStatus(
  store: CodeStore,
  privateKeyB64: string,
  rawLicense: unknown,
  nowMs: number,
): Promise<{ ok: true; estado: RemoteState; signed: string } | Failure> {
  const lic = readLicense(privateKeyB64, rawLicense);
  if (!lic) return fail(400, MSG.badLicense);
  const code = await store.codeForTag(lic.tag);
  const rec = code ? await store.get(code) : null;
  let estado: RemoteState = "desconocido";
  if (code && rec) {
    const isRegistered = await store.touch(code, lic.device, nowMs);
    estado = rec.status === "suspendido" ? "suspendido" : isRegistered ? "activo" : "liberado";
  }
  return { ok: true, estado, signed: signStatus(privateKeyB64, lic.device, estado, nowSec(nowMs)) };
}

// ---------------------------------------------------------------- panel

/** La sesión queda atada a la clave: si se cambia la clave, se cierran todas las sesiones. */
function panelKey(secret: string, password: string): string {
  return createHmac("sha256", secret).update(`kine-panel:${password}`).digest("base64url");
}

export function newPanelSession(secret: string, password: string, nowMs: number): string {
  return signToken(panelKey(secret, password), { k: "panel", exp: nowSec(nowMs) + PANEL_SESSION_SEC });
}

export function isPanelSession(secret: string, password: string, token: unknown, nowMs: number): boolean {
  const data = verifyToken<{ exp: number; k?: unknown }>(panelKey(secret, password), token, nowSec(nowMs));
  return data?.k === "panel";
}

/** Código nuevo para un consultorio ([privateKeyB64] arma la etiqueta que llevan sus licencias). */
export async function createForBuyer(
  store: CodeStore,
  privateKeyB64: string,
  input: { name: unknown; equipos: unknown; note: unknown },
  nowMs: number,
): Promise<{ ok: true; record: CodeRecord } | Failure> {
  const name = cleanText(input.name, 60);
  if (!name) return fail(400, "Poné el nombre del consultorio.");
  const equipos = parseEquipos(input.equipos);
  if (equipos === null) return fail(400, `La cantidad de equipos tiene que ser de 1 a ${MAX_EQUIPOS}.`);
  const note = cleanText(input.note, 120);
  // Con 31^8 combinaciones casi nunca se repite; por las dudas se prueba otra vez
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = newCode();
    if (await store.create({ code, tag: codeTag(privateKeyB64, code), name, note, equipos, createdAt: nowMs })) {
      const rec = await store.get(code);
      if (rec) return { ok: true, record: rec };
    }
  }
  return fail(500, "No se pudo crear el código. Probá de nuevo.");
}

/** Cambios desde el panel: suspender, reactivar, cambiar la cantidad de equipos, liberar uno o editar el nombre. */
export async function changeCode(store: CodeStore, input: Record<string, unknown>, nowMs: number): Promise<{ ok: true; record: CodeRecord } | Failure> {
  const code = normalizeCode(input.codigo);
  if (!code) return fail(400, "Código inválido.");
  const current = await store.get(code);
  if (!current) return fail(404, "Ese código no existe.");
  let rec: CodeRecord | null;
  switch (input.accion) {
    case "suspender":
      rec = await store.update(code, { status: "suspendido", suspendedAt: current.status === "suspendido" ? current.suspendedAt : nowMs });
      break;
    case "reactivar":
      rec = await store.update(code, { status: "activo", suspendedAt: 0 });
      break;
    case "equipos": {
      const equipos = parseEquipos(input.equipos);
      if (equipos === null) return fail(400, `La cantidad de equipos tiene que ser de 1 a ${MAX_EQUIPOS}.`);
      if (equipos < current.devices.length) {
        return fail(400, `Ya hay ${plural(current.devices.length, "equipo activado", "equipos activados")}: liberá alguno antes de bajar la cantidad.`);
      }
      rec = await store.update(code, { equipos });
      break;
    }
    case "liberar": {
      const device = normalizeDevice(input.dispositivo);
      if (!device) return fail(400, "Equipo inválido.");
      await store.release(code, device);
      rec = await store.get(code);
      break;
    }
    case "editar": {
      const name = cleanText(input.nombre, 60);
      if (!name) return fail(400, "Poné el nombre del consultorio.");
      rec = await store.update(code, { name, note: cleanText(input.nota, 120) });
      break;
    }
    default:
      return fail(400, "Acción desconocida.");
  }
  return rec ? { ok: true, record: rec } : fail(404, "Ese código no existe.");
}

/** true si esa IP ya hizo demasiados intentos de ese tipo. */
export async function tooManyAttempts(store: CodeStore, scope: keyof typeof LIMITS, ip: string): Promise<boolean> {
  const { max, windowSec } = LIMITS[scope];
  return (await store.hit(`${scope}:${cleanText(ip, 64) || "sin-ip"}`, windowSec)) > max;
}

// ---------------------------------------------------------------- instaladores

export { FILE_NAME, newPathname, tipoOfPathname } from "./archivos.ts";

/** Deja publicado un instalador nuevo y devuelve el anterior (para borrarlo). */
export async function publishVersion(
  store: CodeStore,
  input: { pathname: unknown; size: number },
  nowMs: number,
): Promise<{ ok: true; version: Version; previous: Version | null } | Failure> {
  const tipo = tipoOfPathname(input.pathname);
  if (!tipo || typeof input.pathname !== "string") return fail(400, "Archivo inválido.");
  if (!Number.isFinite(input.size) || input.size <= 0) return fail(400, "El archivo no se subió bien. Probá de nuevo.");
  const previous = await store.getVersion(tipo);
  const version: Version = { tipo, pathname: input.pathname, size: input.size, uploadedAt: nowMs };
  await store.setVersion(version);
  return { ok: true, version, previous: previous && previous.pathname !== version.pathname ? previous : null };
}
