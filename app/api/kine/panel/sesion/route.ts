import type { NextRequest } from "next/server";
import { samePassword } from "@/lib/kine/crypto";
import {
  PANEL_COOKIE, clientIp, forbidden, isPanelRequest, json, readJson, sameOrigin, setup, unavailable,
} from "@/lib/kine/http";
import { MSG, PANEL_SESSION_SEC, newPanelSession, tooManyAttempts } from "@/lib/kine/service";

export const dynamic = "force-dynamic";

/** La cookie solo viaja a las rutas del panel, no puede leerla ninguna página (httpOnly) y no sale de este sitio. */
const cookieOptions = (maxAge: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/api/kine/panel",
  maxAge,
});

/** ¿Ya entró en este celular o compu? */
export async function GET(req: NextRequest) {
  const ctx = setup();
  if (!ctx) return unavailable();
  return json({ ok: true, sesion: isPanelRequest(req, ctx) });
}

/** Entrar con la clave. */
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return forbidden();
  const ctx = setup();
  if (!ctx) return unavailable();
  if (await tooManyAttempts(ctx.store, "login", clientIp(req))) return json({ ok: false, error: MSG.tooMany }, 429);
  const body = await readJson(req);
  if (!samePassword(body?.clave, ctx.config.panelPassword)) return json({ ok: false, error: "Clave incorrecta." }, 401);
  const res = json({ ok: true });
  res.cookies.set(PANEL_COOKIE, newPanelSession(ctx.config.secret, ctx.config.panelPassword, Date.now()), cookieOptions(PANEL_SESSION_SEC));
  return res;
}

/** Salir. */
export async function DELETE(req: NextRequest) {
  if (!sameOrigin(req)) return forbidden();
  const res = json({ ok: true });
  res.cookies.set(PANEL_COOKIE, "", cookieOptions(0));
  return res;
}
