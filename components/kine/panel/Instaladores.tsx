"use client";

import { useRef, useState } from "react";
import { uploadPresigned } from "@vercel/blob/client";
import { Monitor, Tablet, Upload } from "lucide-react";
import { CONTENT_TYPE, FILE_NAME, MAX_FILE_BYTES, newPathname } from "@/lib/kine/archivos";
import { formatSize, postJson } from "../ui";
import { type Versiones, fecha } from "./datos";

type Tipo = "pc" | "tablet";

/**
 * Los instaladores que se bajan desde /kine/instalar. Se suben desde acá directo al Blob privado de
 * Vercel (el archivo no pasa por la web) y el anterior se borra solo.
 */
export function Instaladores({ versiones, isBlobReady, onSubido }: { versiones: Versiones; isBlobReady: boolean; onSubido: () => void }) {
  return (
    <section className="rounded-3xl border border-kine-line bg-white p-5 shadow-[0_2px_16px_-10px_rgba(10,42,77,0.25)]">
      <h2 className="flex items-center gap-2 font-kine-display text-lg font-bold text-kine-navy">
        <Upload className="h-5 w-5 text-kine-primary" /> Instaladores
      </h2>
      <p className="mt-1 text-sm text-kine-muted">Lo que se baja en /kine/instalar. Cuando armes uno nuevo, subilo acá.</p>
      {!isBlobReady && (
        <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">
          Falta conectar el Blob privado en Vercel: hasta entonces no se puede subir ni bajar.
        </p>
      )}
      <div className="mt-4 space-y-3">
        {(["pc", "tablet"] as const).map((tipo) => (
          <Fila key={tipo} tipo={tipo} version={versiones[tipo]} isDisabled={!isBlobReady} onSubido={onSubido} />
        ))}
      </div>
    </section>
  );
}

function Fila({ tipo, version, isDisabled, onSubido }: { tipo: Tipo; version: Versiones[Tipo]; isDisabled: boolean; onSubido: () => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [progreso, setProgreso] = useState<number | null>(null);
  const [error, setError] = useState("");
  const Icon = tipo === "pc" ? Monitor : Tablet;
  const extension = tipo === "pc" ? ".exe" : ".apk";

  async function subir(archivo: File) {
    setError("");
    if (!archivo.name.toLowerCase().endsWith(extension)) {
      setError(`Elegí el archivo ${FILE_NAME[tipo]} (termina en ${extension}).`);
      return;
    }
    if (archivo.size > MAX_FILE_BYTES) {
      setError("Ese archivo es demasiado grande.");
      return;
    }
    const pathname = newPathname(tipo, new Date());
    setProgreso(0);
    try {
      await uploadPresigned(pathname, archivo, {
        access: "private",
        handleUploadUrl: "/api/kine/panel/subir",
        multipart: true,
        contentType: CONTENT_TYPE[tipo],
        onUploadProgress: (e) => setProgreso(Math.round(e.percentage)),
      });
      const res = await postJson("/api/kine/panel/versiones", { pathname });
      if (!res.ok) throw new Error(res.error ?? "No se pudo publicar.");
      onSubido();
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo subir. Probá de nuevo.");
    } finally {
      setProgreso(null);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div className="rounded-2xl border border-kine-line p-3">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 shrink-0 text-kine-primary" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-kine-navy">{tipo === "pc" ? "Compu" : "Tablet"} · {FILE_NAME[tipo]}</p>
          <p className="text-xs text-kine-muted">
            {version ? `Subido el ${fecha(version.uploadedAt)} · ${formatSize(version.size)}` : "Todavía no hay ninguno subido"}
          </p>
        </div>
        <input ref={input} type="file" accept={extension} className="hidden" onChange={(e) => e.target.files?.[0] && subir(e.target.files[0])} />
        <button type="button" disabled={isDisabled || progreso !== null} onClick={() => input.current?.click()}
          className="rounded-xl bg-kine-navy px-3 py-2 text-sm font-semibold text-white hover:bg-kine-primary disabled:opacity-40">
          {progreso !== null ? `${progreso}%` : version ? "Subir nuevo" : "Subir"}
        </button>
      </div>
      {progreso !== null && (
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-kine-bg">
          <div className="h-full rounded-full bg-kine-primary transition-[width]" style={{ width: `${progreso}%` }} />
        </div>
      )}
      {error && <p role="alert" className="mt-2 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}
