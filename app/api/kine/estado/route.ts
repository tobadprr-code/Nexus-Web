import type { NextRequest } from "next/server";
import { appOrigin, clientIp, forbidden, json, preflight, readJson, setup, unavailable } from "@/lib/kine/http";
import { MSG, checkStatus, tooManyAttempts } from "@/lib/kine/service";

export const dynamic = "force-dynamic";

export const OPTIONS = preflight;

/**
 * Nexus Kine pregunta acá, cuando tiene internet, si su código sigue activo. Así el panel sabe cuándo se usó
 * por última vez y, si el código se suspendió, Kine se bloquea (igual deja bajar la copia de los datos).
 */
export async function POST(req: NextRequest) {
  const origin = appOrigin(req);
  if (!origin) return forbidden();
  const ctx = setup();
  if (!ctx) return unavailable(origin);
  if (await tooManyAttempts(ctx.store, "status", clientIp(req))) return json({ ok: false, error: MSG.tooMany }, 429, origin);
  const body = await readJson(req);
  const res = await checkStatus(ctx.store, ctx.config.licensePrivateKey, body?.licencia, Date.now());
  if (!res.ok) return json({ ok: false, error: res.error }, res.status, origin);
  return json({ ok: true, estado: res.estado, firma: res.signed }, 200, origin);
}
