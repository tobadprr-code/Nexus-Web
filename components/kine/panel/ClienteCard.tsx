"use client";

import { useState } from "react";
import { Ban, CheckCircle2, Copy, Minus, Monitor, Pencil, Plus, RotateCcw, Send, Tablet, Unplug } from "lucide-react";
import { copyText } from "../ui";
import { type Cliente, type Equipo, diasSinUso, fecha, haceCuanto, mensajeCodigo, ultimoUso } from "./datos";

/** Cambio que pide la tarjeta; devuelve el error (o null si salió bien). */
export type Accion = (accion: string, extra?: Record<string, unknown>) => Promise<string | null>;

/** Días sin señales a partir de los cuales se avisa (dejó de usarlo o no tiene internet). */
const AVISO_DIAS = 7;

export function ClienteCard({ cliente: c, ahora, origen, onAccion }: { cliente: Cliente; ahora: number; origen: string; onAccion: Accion }) {
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const isSuspended = c.status === "suspendido";
  const dias = diasSinUso(c, ahora);

  async function run(accion: string, extra: Record<string, unknown> = {}, pregunta?: string) {
    if (pregunta && !window.confirm(pregunta)) return;
    setIsBusy(true);
    setError((await onAccion(accion, extra)) ?? "");
    setIsBusy(false);
  }

  return (
    <article className={`rounded-3xl border p-5 shadow-[0_2px_16px_-10px_rgba(10,42,77,0.25)] ${isSuspended ? "border-red-200 bg-red-50/50" : "border-kine-line bg-white"}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-kine-display text-lg font-bold text-kine-navy">{c.name}</h3>
          {c.note && <p className="text-sm text-kine-muted">{c.note}</p>}
        </div>
        {isSuspended ? (
          <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">Suspendido{c.suspendedAt ? ` · ${fecha(c.suspendedAt)}` : ""}</span>
        ) : (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-800">Activo</span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={async () => setIsCopied(await copyText(c.code))}
          className="inline-flex items-center gap-2 rounded-xl border border-kine-line bg-kine-bg px-3 py-2 font-kine-display text-base font-bold tracking-[0.08em] text-kine-primary"
          title="Copiar el código"
        >
          {c.code} {isCopied ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4 text-kine-muted" />}
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(mensajeCodigo(c, origen))}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-kine-line px-3 py-2 text-sm font-semibold text-kine-navy hover:border-kine-primary"
        >
          <Send className="h-4 w-4" /> Mandar por WhatsApp
        </a>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
        <Dato titulo="Usó el sistema" valor={haceCuanto(ultimoUso(c), ahora)} />
        <Dato titulo="Equipos" valor={`${c.devices.length} de ${c.equipos}`} />
        <Dato titulo="Descargas" valor={String(c.downloads)} />
      </dl>

      {dias !== null && dias >= AVISO_DIAS && !isSuspended && (
        <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">
          Hace {dias} días que no hay señales: dejó de usarlo o esos equipos no tienen internet.
        </p>
      )}

      {c.devices.length > 0 && (
        <ul className="mt-4 divide-y divide-kine-line rounded-2xl border border-kine-line bg-white">
          {c.devices.map((d) => (
            <EquipoFila key={d.id} equipo={d} ahora={ahora} isBusy={isBusy}
              onLiberar={() => run("liberar", { dispositivo: d.id }, `¿Liberar «${d.modelo}»? Ese equipo deja de andar hasta que lo activen de nuevo con el código.`)} />
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {isSuspended ? (
          <button type="button" disabled={isBusy} onClick={() => run("reactivar")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50">
            <RotateCcw className="h-4 w-4" /> Reactivar
          </button>
        ) : (
          <button type="button" disabled={isBusy}
            onClick={() => run("suspender", {}, `¿Suspender a ${c.name}? La próxima vez que su Nexus Kine tenga internet se bloquea (igual puede bajar la copia de sus datos). Lo podés reactivar cuando quieras.`)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50">
            <Ban className="h-4 w-4" /> Suspender
          </button>
        )}
        <span className="ml-1 inline-flex items-center gap-1 rounded-xl border border-kine-line bg-white px-1 py-1 text-sm">
          <button type="button" aria-label="Un equipo menos" disabled={isBusy || c.equipos <= 1} onClick={() => run("equipos", { equipos: c.equipos - 1 })}
            className="rounded-lg p-1.5 text-kine-navy hover:bg-kine-bg disabled:opacity-30"><Minus className="h-4 w-4" /></button>
          <span className="px-1 font-semibold text-kine-navy">{c.equipos} {c.equipos === 1 ? "equipo" : "equipos"}</span>
          <button type="button" aria-label="Un equipo más" disabled={isBusy} onClick={() => run("equipos", { equipos: c.equipos + 1 })}
            className="rounded-lg p-1.5 text-kine-navy hover:bg-kine-bg disabled:opacity-30"><Plus className="h-4 w-4" /></button>
        </span>
        <button type="button" onClick={() => setIsEditing(!isEditing)} className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-kine-muted hover:text-kine-navy">
          <Pencil className="h-4 w-4" /> Editar
        </button>
      </div>

      {isEditing && <Editar cliente={c} isBusy={isBusy} onGuardar={async (nombre, nota) => { await run("editar", { nombre, nota }); setIsEditing(false); }} />}
      {error && <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
    </article>
  );
}

function Dato({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <div className="rounded-xl bg-kine-bg px-3 py-2">
      <dt className="text-xs font-medium text-kine-muted">{titulo}</dt>
      <dd className="font-semibold text-kine-navy">{valor}</dd>
    </div>
  );
}

function EquipoFila({ equipo: d, ahora, isBusy, onLiberar }: { equipo: Equipo; ahora: number; isBusy: boolean; onLiberar: () => void }) {
  const Icon = d.tipo === "tablet" ? Tablet : Monitor;
  return (
    <li className="flex items-center gap-3 px-3 py-2.5">
      <Icon className="h-5 w-5 shrink-0 text-kine-primary" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-kine-navy">{d.modelo || (d.tipo === "tablet" ? "Tablet" : "Compu")}</p>
        <p className="text-xs text-kine-muted">Activado el {fecha(d.at)} · usado {haceCuanto(d.visto, ahora)}</p>
      </div>
      <button type="button" disabled={isBusy} onClick={onLiberar} title="Liberar este equipo (por ejemplo, si cambió de compu)"
        className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-kine-muted hover:bg-red-50 hover:text-red-700 disabled:opacity-40">
        <Unplug className="h-4 w-4" /> Liberar
      </button>
    </li>
  );
}

function Editar({ cliente, isBusy, onGuardar }: { cliente: Cliente; isBusy: boolean; onGuardar: (nombre: string, nota: string) => void }) {
  const [nombre, setNombre] = useState(cliente.name);
  const [nota, setNota] = useState(cliente.note);
  return (
    <form className="mt-4 grid gap-2 rounded-2xl border border-kine-line bg-white p-3 sm:grid-cols-[1fr_1fr_auto]"
      onSubmit={(e) => { e.preventDefault(); onGuardar(nombre, nota); }}>
      <input value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={60} aria-label="Nombre del consultorio"
        className="rounded-xl border border-kine-line px-3 py-2 text-sm outline-none focus:border-kine-primary" />
      <input value={nota} onChange={(e) => setNota(e.target.value)} maxLength={120} placeholder="Nota (opcional)" aria-label="Nota"
        className="rounded-xl border border-kine-line px-3 py-2 text-sm outline-none focus:border-kine-primary" />
      <button type="submit" disabled={isBusy || !nombre.trim()} className="rounded-xl bg-kine-primary px-4 py-2 text-sm font-bold text-white disabled:opacity-50">Guardar</button>
    </form>
  );
}
