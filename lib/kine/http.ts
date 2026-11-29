import { NextResponse, type NextRequest } from "next/server";
import { readConfig, type KineConfig } from "./config.ts";
import { isPanelSession } from "./service.ts";
import { getStore, type CodeStore } from "./store.ts";

export const PANEL_COOKIE = "kine_panel";
export const UNAVAILABLE = "La activación todavía no está lista. Escribile a Nexus Digital.";

export interface Context {
  store: CodeStore;
  config: KineConfig;
}

/** Base de datos + secretos; null si falta configurar algo en Vercel. */
export function setup(): Context | null {
  const store = getStore();
  const config = readConfig();
  return store && config ? { store, config } : null;
}

/**
 * Nexus Kine corre en el equipo del consultorio (http://127.0.0.1:puerto) y desde ahí le pregunta a
 * esta web. Solo esos orígenes pueden leer las respuestas de /api/kine/activar y /api/kine/estado.
 */
const LOOPBACK_ORIGIN = /^http:\/\/(127\.0\.0\.1|localhost)(:\d{1,5})?$/;

export function appOrigin(req: NextRequest): string | null {
  const origin = req.headers.get("origin");
  return origin && LOOPBACK_ORIGIN.test(origin) ? origin : null;
}

function corsHeaders(origin: string): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "600",
    Vary: "Origin",
  };
}

/** Respuesta al "¿puedo?" que manda el navegador antes de un pedido desde Nexus Kine. */
export function preflight(req: NextRequest): NextResponse {
  const origin = appOrigin(req);
  if (!origin) return new NextResponse(null, { status: 403 });
  return new NextResponse(null, { status: 204, headers: corsHeaders(origin) });
}

/** Respuesta JSON que nunca se guarda en caché; con [origin] la puede leer Nexus Kine. */
export function json(body: Record<string, unknown>, status = 200, origin: string | null = null): NextResponse {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...(origin ? corsHeaders(origin) : {}) } });
}

/** Cuerpo JSON como objeto, o null si no es un objeto. */
export async function readJson(req: NextRequest): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await req.json();
    return body !== null && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** IP de quien hace el pedido: primero la que pone Vercel (no se puede falsificar desde afuera). */
export function clientIp(req: NextRequest): string {
  const vercel = req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return (vercel || req.headers.get("x-real-ip") || forwarded || "local").slice(0, 64);
}

/** Solo se aceptan pedidos que salen de las propias páginas (frena formularios de otros sitios). */
export function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** true si el pedido trae una sesión válida del panel. */
export function isPanelRequest(req: NextRequest, ctx: Context): boolean {
  const token = req.cookies.get(PANEL_COOKIE)?.value;
  return isPanelSession(ctx.config.secret, ctx.config.panelPassword, token, Date.now());
}

export const forbidden = (origin: string | null = null): NextResponse => json({ ok: false, error: "Pedido no válido." }, 403, origin);
export const unavailable = (origin: string | null = null): NextResponse => json({ ok: false, error: UNAVAILABLE }, 503, origin);
