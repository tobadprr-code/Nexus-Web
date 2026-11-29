import type { NextRequest } from "next/server";
import { blobReady, blobSize, deleteBlob } from "@/lib/kine/descargas";
import { forbidden, isPanelRequest, json, readJson, sameOrigin, setup, unavailable } from "@/lib/kine/http";
import { publishVersion, tipoOfPathname } from "@/lib/kine/service";

export const dynamic = "force-dynamic";

/** Después de subir un instalador: se publica (es el que se baja desde ahora) y se borra el anterior. */
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return forbidden();
  const ctx = setup();
  if (!ctx) return unavailable();
  if (!isPanelRequest(req, ctx)) return json({ ok: false, error: "Tenés que entrar con tu clave." }, 401);
  if (!blobReady()) return json({ ok: false, error: "Falta conectar el Blob privado en Vercel (ver el instructivo)." }, 503);
  const body = await readJson(req);
  const pathname = body?.pathname;
  if (!tipoOfPathname(pathname) || typeof pathname !== "string") return json({ ok: false, error: "Archivo inválido." }, 400);
  const size = await blobSize(pathname);
  if (size === null) return json({ ok: false, error: "No se encontró el archivo subido. Probá subirlo de nuevo." }, 404);
  const res = await publishVersion(ctx.store, { pathname, size }, Date.now());
  if (!res.ok) return json({ ok: false, error: res.error }, res.status);
  if (res.previous) await deleteBlob(res.previous.pathname);
  return json({ ok: true, version: res.version });
}
