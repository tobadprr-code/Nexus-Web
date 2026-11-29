import { NextResponse, type NextRequest } from "next/server";
import { parseTipo } from "@/lib/kine/codes";
import { blobReady, localDownload, signedDownloadUrl } from "@/lib/kine/descargas";
import { UNAVAILABLE, clientIp, setup } from "@/lib/kine/http";
import { MSG, authorizeDownload, tooManyAttempts } from "@/lib/kine/service";

export const dynamic = "force-dynamic";

const NOT_READY = "Todavía no está subido el instalador. Escribile a Nexus Digital y te lo pasamos.";

const text = (msg: string, status: number): Response =>
  new Response(msg, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

/**
 * Instalar, paso 2: con el link firmado de /api/kine/instalar/validar (?t=) y el tipo de equipo (?p=pc|tablet)
 * manda al navegador a bajar el instalador desde el Blob privado (link que vence en 10 minutos).
 */
export async function GET(req: NextRequest) {
  const ctx = setup();
  if (!ctx) return text(UNAVAILABLE, 503);
  const tipo = parseTipo(req.nextUrl.searchParams.get("p"));
  if (!tipo) return text("Falta elegir compu o tablet.", 400);
  if (await tooManyAttempts(ctx.store, "download", clientIp(req))) return text(MSG.tooMany, 429);
  const res = await authorizeDownload(ctx.store, ctx.config.secret, req.nextUrl.searchParams.get("t"), Date.now());
  if (!res.ok) return text(res.error, res.status);

  if (!blobReady()) {
    const local = await localDownload(tipo);
    return local ?? text(NOT_READY, 503);
  }
  const version = await ctx.store.getVersion(tipo);
  if (!version) return text(NOT_READY, 503);
  try {
    const url = await signedDownloadUrl(version.pathname, Date.now());
    return NextResponse.redirect(url, { status: 302, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[kine] no se pudo firmar la descarga", error);
    return text("No se pudo preparar la descarga. Probá de nuevo en un minuto.", 502);
  }
}
