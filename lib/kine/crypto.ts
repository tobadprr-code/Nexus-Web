import {
  createHash,
  createHmac,
  createPrivateKey,
  createPublicKey,
  generateKeyPairSync,
  sign,
  timingSafeEqual,
  verify,
  type KeyObject,
} from "node:crypto";

const b64url = (b: Buffer): string => b.toString("base64url");

// ---------------------------------------------------------------- tokens firmados (sesión del panel y descarga)

/** Datos visibles + firma HMAC. [exp] en segundos desde 1970: después de eso el token no sirve. */
export function signToken(secret: string, data: { exp: number; [key: string]: unknown }): string {
  const body = b64url(Buffer.from(JSON.stringify(data), "utf8"));
  const mac = createHmac("sha256", secret).update(body).digest();
  return `${body}.${b64url(mac)}`;
}

/** Devuelve los datos si la firma es correcta y no venció; si no, null. */
export function verifyToken<T extends { exp: number }>(secret: string, token: unknown, nowSec: number): T | null {
  if (typeof token !== "string" || token.length === 0 || token.length > 2000) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  const expected = createHmac("sha256", secret).update(body).digest();
  const got = Buffer.from(sig, "base64url");
  if (got.length !== expected.length || !timingSafeEqual(got, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as T;
    if (typeof data !== "object" || data === null || typeof data.exp !== "number" || data.exp < nowSec) return null;
    return data;
  } catch {
    return null;
  }
}

/** Compara la clave del panel sin dar pistas por el tiempo que tarda. */
export function samePassword(given: unknown, expected: string): boolean {
  if (typeof given !== "string" || given.length === 0 || given.length > 200 || expected.length === 0) return false;
  const a = createHash("sha256").update(given, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

// ---------------------------------------------------------------- licencia de cada equipo

export const LICENSE_PREFIX = "K1";
const LICENSE_CONTEXT = "kine-licencia-v1";
const HEX16 = /^[0-9a-f]{16}$/;

/**
 * Etiqueta del código que va en la licencia. Es un HMAC con la clave privada (no un hash simple):
 * los códigos son pocos (31^8) y con un hash cualquiera podría adivinar el código mirando una licencia.
 */
export function codeTag(privateKeyB64: string, code: string): string {
  return createHmac("sha256", `kine-etiqueta|${privateKeyB64}`).update(code, "utf8").digest("hex").slice(0, 16);
}

export function licensePayload(device: string, tag: string, issuedAtSec: number): string {
  return `${LICENSE_CONTEXT}|${device}|${tag}|${issuedAtSec}`;
}

const keyCache = new Map<string, { privateKey: KeyObject; publicKey: KeyObject }>();

/** Claves armadas a partir de la privada (base64, PKCS#8); se arman una sola vez. */
function keysFrom(privateKeyB64: string): { privateKey: KeyObject; publicKey: KeyObject } {
  const cached = keyCache.get(privateKeyB64);
  if (cached) return cached;
  const privateKey = createPrivateKey({ key: Buffer.from(privateKeyB64, "base64"), format: "der", type: "pkcs8" });
  const keys = { privateKey, publicKey: createPublicKey(privateKey) };
  keyCache.set(privateKeyB64, keys);
  return keys;
}

/**
 * Licencia "K1.<datos>.<firma>" para un equipo. La firma es ECDSA P-256 (formato DER, el que usa
 * openssl_verify de PHP), así Nexus Kine la verifica sin internet con la clave pública que trae adentro.
 */
export function signLicense(privateKeyB64: string, device: string, tag: string, issuedAtSec: number): string {
  const payload = Buffer.from(licensePayload(device, tag, issuedAtSec), "utf8");
  const signature = sign("sha256", payload, keysFrom(privateKeyB64).privateKey);
  return `${LICENSE_PREFIX}.${b64url(payload)}.${b64url(signature)}`;
}

export interface LicenseData {
  device: string;
  tag: string;
  issuedAt: number;
}

function parseLicense(license: unknown): { payload: Buffer; signature: Buffer; data: LicenseData } | null {
  if (typeof license !== "string" || license.length > 1000) return null;
  const parts = license.trim().split(".");
  if (parts.length !== 3 || parts[0] !== LICENSE_PREFIX) return null;
  const payload = Buffer.from(parts[1], "base64url");
  const fields = payload.toString("utf8").split("|");
  if (fields.length !== 4 || fields[0] !== LICENSE_CONTEXT || !HEX16.test(fields[1]) || !HEX16.test(fields[2])) return null;
  return {
    payload,
    signature: Buffer.from(parts[2], "base64url"),
    data: { device: fields[1], tag: fields[2], issuedAt: Number(fields[3]) || 0 },
  };
}

function signedBy(publicKey: KeyObject, payload: Buffer, signature: Buffer): boolean {
  try {
    return verify("sha256", payload, publicKey, signature);
  } catch {
    return false;
  }
}

/** Datos de la licencia si la firmó esta web (se usa para saber de qué código y equipo es); si no, null. */
export function readLicense(privateKeyB64: string, license: unknown): LicenseData | null {
  const parsed = parseLicense(license);
  if (!parsed) return null;
  return signedBy(keysFrom(privateKeyB64).publicKey, parsed.payload, parsed.signature) ? parsed.data : null;
}

/** Lo mismo que hace Nexus Kine: firma válida y para este equipo. */
export function verifyLicense(publicKeyB64: string, license: string, device: string): boolean {
  const parsed = parseLicense(license);
  if (!parsed || parsed.data.device !== device) return false;
  try {
    const key = createPublicKey({ key: Buffer.from(publicKeyB64, "base64"), format: "der", type: "spki" });
    return signedBy(key, parsed.payload, parsed.signature);
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------- respuesta firmada del estado

export const STATUS_PREFIX = "S1";
const STATUS_CONTEXT = "kine-estado-v1";

/**
 * Lo que contesta la web cuando Kine pregunta si su código sigue activo, firmado: así Kine no le cree
 * a cualquiera que le mande "suspendido" o "activo", solo a la web, para ese equipo y más nuevo que lo último.
 */
export function signStatus(privateKeyB64: string, device: string, estado: string, issuedAtSec: number): string {
  const payload = Buffer.from(`${STATUS_CONTEXT}|${device}|${estado}|${issuedAtSec}`, "utf8");
  const signature = sign("sha256", payload, keysFrom(privateKeyB64).privateKey);
  return `${STATUS_PREFIX}.${b64url(payload)}.${b64url(signature)}`;
}

/** Datos de una respuesta de estado si la firma es válida (lo mismo que hace Kine); si no, null. */
export function readStatus(publicKeyB64: string, signed: string): { device: string; estado: string; issuedAt: number } | null {
  const parts = signed.split(".");
  if (parts.length !== 3 || parts[0] !== STATUS_PREFIX) return null;
  const payload = Buffer.from(parts[1], "base64url");
  const fields = payload.toString("utf8").split("|");
  if (fields.length !== 4 || fields[0] !== STATUS_CONTEXT || !HEX16.test(fields[1])) return null;
  try {
    const key = createPublicKey({ key: Buffer.from(publicKeyB64, "base64"), format: "der", type: "spki" });
    if (!signedBy(key, payload, Buffer.from(parts[2], "base64url"))) return null;
  } catch {
    return null;
  }
  return { device: fields[1], estado: fields[2], issuedAt: Number(fields[3]) || 0 };
}

/** Par de claves nuevo: la privada va a Vercel (secreta), la pública adentro de Nexus Kine. */
export function generateLicenseKeys(): { privateKeyB64: string; publicKeyB64: string } {
  const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
  return {
    privateKeyB64: privateKey.export({ format: "der", type: "pkcs8" }).toString("base64"),
    publicKeyB64: publicKey.export({ format: "der", type: "spki" }).toString("base64"),
  };
}
