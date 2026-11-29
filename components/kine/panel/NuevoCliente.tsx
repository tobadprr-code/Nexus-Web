"use client";

import { useState } from "react";
import { CheckCircle2, Copy, Plus, Send } from "lucide-react";
import { copyText, postJson } from "../ui";
import { type Cliente, mensajeCodigo } from "./datos";

/** Formulario para darle un código a un consultorio nuevo; muestra el código para copiar o mandar. */
export function NuevoCliente({ origen, onCreado }: { origen: string; onCreado: (c: Cliente) => void }) {
  const [nombre, setNombre] = useState("");
  const [equipos, setEquipos] = useState("2");
  const [nota, setNota] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");
  const [creado, setCreado] = useState<Cliente | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  async function crear(e: React.FormEvent) {
    e.preventDefault();
    setIsBusy(true);
    setError("");
    const res = await postJson("/api/kine/panel/codigos", { accion: "crear", nombre, equipos, nota });
    setIsBusy(false);
    if (!res.ok) {
      setError(res.error ?? "No se pudo crear el código.");
      return;
    }
    const cliente = res.codigo as Cliente;
    setCreado(cliente);
    setIsCopied(false);
    setNombre("");
    setNota("");
    onCreado(cliente);
  }

  return (
    <section className="rounded-3xl border border-kine-line bg-white p-5 shadow-[0_2px_16px_-10px_rgba(10,42,77,0.25)]">
      <h2 className="flex items-center gap-2 font-kine-display text-lg font-bold text-kine-navy">
        <Plus className="h-5 w-5 text-kine-primary" /> Nuevo cliente
      </h2>
      <form onSubmit={crear} className="mt-4 space-y-3">
        <label className="block">
          <span className="text-sm font-semibold text-kine-navy">Consultorio o profesional</span>
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={60} placeholder="Kinesiología Centro"
            className="mt-1 w-full rounded-xl border border-kine-line px-3 py-2.5 outline-none focus:border-kine-primary" />
        </label>
        <div className="grid grid-cols-[110px_1fr] gap-3">
          <label className="block">
            <span className="text-sm font-semibold text-kine-navy">Equipos</span>
            <input type="number" min={1} max={20} value={equipos} onChange={(e) => setEquipos(e.target.value)}
              className="mt-1 w-full rounded-xl border border-kine-line px-3 py-2.5 outline-none focus:border-kine-primary" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-kine-navy">Nota (opcional)</span>
            <input value={nota} onChange={(e) => setNota(e.target.value)} maxLength={120} placeholder="Ej.: paga el 5 de cada mes"
              className="mt-1 w-full rounded-xl border border-kine-line px-3 py-2.5 outline-none focus:border-kine-primary" />
          </label>
        </div>
        <p className="text-xs text-kine-muted">Equipos = cuántas compus y tablets puede activar con ese código.</p>
        {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
        <button type="submit" disabled={isBusy || !nombre.trim()}
          className="w-full rounded-2xl bg-kine-primary px-4 py-3 font-kine-display font-semibold text-white hover:bg-kine-dark disabled:opacity-50">
          {isBusy ? "Creando…" : "Crear código"}
        </button>
      </form>

      {creado && (
        <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-sm font-semibold text-emerald-900">Código de {creado.name}:</p>
          <p className="mt-1 font-kine-display text-2xl font-bold tracking-[0.1em] text-kine-navy">{creado.code}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" onClick={async () => setIsCopied(await copyText(mensajeCodigo(creado, origen)))}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-kine-navy ring-1 ring-kine-line">
              {isCopied ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />} {isCopied ? "Copiado" : "Copiar mensaje"}
            </button>
            <a href={`https://wa.me/?text=${encodeURIComponent(mensajeCodigo(creado, origen))}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2 text-sm font-bold text-white">
              <Send className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
