import type { NextRequest } from "next/server";
import { appOrigin, clientIp, forbidden, json, preflight, readJson, sameOrigin, setup, unavailable } from "@/lib/kine/http";
import { MSG, activateDevice, tooManyAttempts } from "@/lib/kine/service";

export const dynamic = "force-dynamic";

export const OPTIONS = preflight;

/**
 * Activa Nexus Kine en un equipo. Lo pide el propio Kine desde el equipo (http://127.0.0.1) o la página
 * /kine/activar (para un equipo sin internet: se escribe la clave del equipo y se pega la licencia).
 */
export async function POST(req: NextRequest) {
  const origin = appOrigin(req);
  if (!origin && !sameOrigin(req)) return forbidden();
  const ctx = setup();
  if (!ctx) return unavailable(origin);
  if (await tooManyAttempts(ctx.store, "activate", clientIp(req))) return json({ ok: false, error: MSG.tooMany }, 429, origin);
  const body = await readJson(req);
  const res = await activateDevice(
    ctx.store,
    ctx.config.licensePrivateKey,
    { code: body?.codigo, device: body?.dispositivo, tipo: body?.tipo, model: body?.modelo },
    Date.now(),
  );
  if (!res.ok) return json({ ok: false, error: res.error }, res.status, origin);
  return json({ ok: true, licencia: res.license, nueva: res.fresh, usados: res.used, equipos: res.equipos, nombre: res.name }, 200, origin);
}
