import { issueSignedToken } from "@vercel/blob";
import { handleUploadPresigned, type HandleUploadPresignedBody } from "@vercel/blob/client";
import type { NextRequest } from "next/server";
import { CONTENT_TYPE, MAX_FILE_BYTES, blobReady } from "@/lib/kine/descargas";
import { forbidden, isPanelRequest, json, sameOrigin, setup, unavailable } from "@/lib/kine/http";
import { tipoOfPathname } from "@/lib/kine/service";

export const dynamic = "force-dynamic";

const UPLOAD_WINDOW_MS = 60 * 60 * 1000;

/**
 * Subir un instalador desde el panel: el navegador lo manda directo al Blob privado (no pasa por la web).
 * Acá solo se da el permiso, y únicamente para kine/<pc|tablet>/<fecha>/<nombre del instalador>.
 */
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return forbidden();
  const ctx = setup();
  if (!ctx) return unavailable();
  if (!isPanelRequest(req, ctx)) return json({ ok: false, error: "Tenés que entrar con tu clave." }, 401);
  if (!blobReady()) return json({ ok: false, error: "Falta conectar el Blob privado en Vercel (ver el instructivo)." }, 503);
  let body: HandleUploadPresignedBody;
  try {
    body = (await req.json()) as HandleUploadPresignedBody;
  } catch {
    return json({ ok: false, error: "Pedido no válido." }, 400);
  }
  try {
    const result = await handleUploadPresigned({
      body,
      request: req,
      getSignedToken: async (pathname) => {
        const tipo = tipoOfPathname(pathname);
        if (!tipo) throw new Error("Archivo inválido.");
        const allowedContentTypes = [CONTENT_TYPE[tipo], "application/octet-stream"];
        const token = await issueSignedToken({
          pathname,
          operations: ["put"],
          validUntil: Date.now() + UPLOAD_WINDOW_MS,
          allowedContentTypes,
          maximumSizeInBytes: MAX_FILE_BYTES,
        });
        return { token, urlOptions: { allowedContentTypes, maximumSizeInBytes: MAX_FILE_BYTES, addRandomSuffix: false, allowOverwrite: false } };
      },
    });
    return json(result as unknown as Record<string, unknown>);
  } catch (error) {
    return json({ ok: false, error: error instanceof Error ? error.message : "No se pudo subir." }, 400);
  }
}
