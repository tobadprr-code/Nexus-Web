import type { NextRequest } from "next/server";
import { blobReady } from "@/lib/kine/descargas";
import { forbidden, isPanelRequest, json, readJson, sameOrigin, setup, unavailable } from "@/lib/kine/http";
import { changeCode, createForBuyer } from "@/lib/kine/service";

export const dynamic = "force-dynamic";

const NEEDS_LOGIN = "Tenés que entrar con tu clave.";

/** Todos los códigos (del más nuevo al más viejo) y los instaladores que se bajan hoy. */
export async function GET(req: NextRequest) {
  const ctx = setup();
  if (!ctx) return unavailable();
  if (!isPanelRequest(req, ctx)) return json({ ok: false, error: NEEDS_LOGIN }, 401);
  const [codigos, pc, tablet] = await Promise.all([ctx.store.list(), ctx.store.getVersion("pc"), ctx.store.getVersion("tablet")]);
  return json({ ok: true, codigos, versiones: { pc, tablet }, blob: blobReady() });
}

/** Crear un código para un consultorio o cambiar uno (suspender, reactivar, equipos, liberar, editar). */
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return forbidden();
  const ctx = setup();
  if (!ctx) return unavailable();
  if (!isPanelRequest(req, ctx)) return json({ ok: false, error: NEEDS_LOGIN }, 401);
  const body = await readJson(req);
  if (!body) return json({ ok: false, error: "Pedido no válido." }, 400);
  const now = Date.now();
  const res =
    body.accion === "crear"
      ? await createForBuyer(ctx.store, ctx.config.licensePrivateKey, { name: body.nombre, equipos: body.equipos, note: body.nota }, now)
      : await changeCode(ctx.store, body, now);
  if (!res.ok) return json({ ok: false, error: res.error }, res.status);
  return json({ ok: true, codigo: res.record });
}
