import type { NextRequest } from "next/server";
import { blobReady } from "@/lib/kine/descargas";
import { clientIp, forbidden, json, readJson, sameOrigin, setup, unavailable } from "@/lib/kine/http";
import { MSG, checkForDownload, tooManyAttempts } from "@/lib/kine/service";

export const dynamic = "force-dynamic";

/** Instalar, paso 1: si el código es válido, devuelve el link firmado para bajar el sistema. */
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return forbidden();
  const ctx = setup();
  if (!ctx) return unavailable();
  if (await tooManyAttempts(ctx.store, "code", clientIp(req))) return json({ ok: false, error: MSG.tooMany }, 429);
  const body = await readJson(req);
  const res = await checkForDownload(ctx.store, ctx.config.secret, body?.codigo, Date.now());
  if (!res.ok) return json({ ok: false, error: res.error }, res.status);
  // En la compu (next dev) sin Blob se prueba con los archivos de una carpeta local
  const isLocal = !blobReady() && process.env.NODE_ENV !== "production" && Boolean(process.env.KINE_DESCARGAS_LOCAL);
  const [pc, tablet] = await Promise.all([ctx.store.getVersion("pc"), ctx.store.getVersion("tablet")]);
  return json({
    ok: true,
    token: res.token,
    nombre: res.name,
    pc: isLocal || pc !== null ? { tamano: pc?.size ?? 0, subido: pc?.uploadedAt ?? 0 } : null,
    tablet: isLocal || tablet !== null ? { tamano: tablet?.size ?? 0, subido: tablet?.uploadedAt ?? 0 } : null,
  });
}
