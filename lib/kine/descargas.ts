import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { del, head, issueSignedToken, presignUrl } from "@vercel/blob";
import { CONTENT_TYPE, FILE_NAME } from "./archivos.ts";
import type { Tipo } from "./codes.ts";

export { CONTENT_TYPE, MAX_FILE_BYTES } from "./archivos.ts";

/**
 * Los instaladores viven en un Vercel Blob PRIVADO: no hay link público. Después de validar el código,
 * la web arma un link firmado que sirve 10 minutos y manda al navegador ahí (el archivo no pasa por la web).
 */
const SIGNED_URL_MS = 10 * 60 * 1000;

/**
 * true si Vercel le pasó a la web el acceso al Blob (al conectarlo al proyecto). Con BLOB_STORE_ID el SDK
 * entra con el token OIDC de cada pedido (no siempre está en process.env), o con BLOB_READ_WRITE_TOKEN.
 */
export function blobReady(env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(env.BLOB_READ_WRITE_TOKEN || env.BLOB_STORE_ID);
}

/** Link para bajar un instalador privado, que vence a los 10 minutos. */
export async function signedDownloadUrl(pathname: string, nowMs: number): Promise<string> {
  const validUntil = nowMs + SIGNED_URL_MS;
  const token = await issueSignedToken({ pathname, operations: ["get"], validUntil });
  const { presignedUrl } = await presignUrl(token, { operation: "get", pathname, access: "private", validUntil });
  return presignedUrl;
}

/** Tamaño de un archivo subido, o null si no está. */
export async function blobSize(pathname: string): Promise<number | null> {
  try {
    return (await head(pathname)).size;
  } catch {
    return null;
  }
}

/** Borra un instalador viejo; si falla, solo queda ocupando lugar. */
export async function deleteBlob(pathname: string): Promise<void> {
  try {
    await del(pathname);
  } catch (error) {
    console.error("[kine] no se pudo borrar el instalador viejo", pathname, error);
  }
}

/** Solo en la compu (next dev): entrega el instalador desde una carpeta local, para probar sin Blob. */
export async function localDownload(tipo: Tipo, env: NodeJS.ProcessEnv = process.env): Promise<Response | null> {
  const dir = env.KINE_DESCARGAS_LOCAL;
  if (env.NODE_ENV === "production" || !dir) return null;
  const file = path.join(dir, FILE_NAME[tipo]);
  try {
    const info = await stat(file);
    const body = Readable.toWeb(createReadStream(file)) as ReadableStream<Uint8Array>;
    return new Response(body, {
      headers: {
        "Content-Type": CONTENT_TYPE[tipo],
        "Content-Disposition": `attachment; filename="${FILE_NAME[tipo]}"`,
        "Content-Length": String(info.size),
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return null;
  }
}
