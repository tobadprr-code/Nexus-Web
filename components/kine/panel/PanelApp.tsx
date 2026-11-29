"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { KeyRound, LogOut, RefreshCw, Search } from "lucide-react";
import { KineBrand, postJson } from "../ui";
import { ClienteCard } from "./ClienteCard";
import { Instaladores } from "./Instaladores";
import { NuevoCliente } from "./NuevoCliente";
import { type Cliente, type Versiones, ultimoUso } from "./datos";

type Fase = "cargando" | "login" | "listo" | "sin-configurar" | "sin-conexion";
type Filtro = "todos" | "activos" | "suspendidos";

const SEMANA_MS = 7 * 24 * 3600 * 1000;

/** Panel de Nexus Kine: códigos de cada consultorio, si lo siguen usando, suspender/reactivar e instaladores. */
export function PanelApp() {
  const [fase, setFase] = useState<Fase>("cargando");
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [versiones, setVersiones] = useState<Versiones>({ pc: null, tablet: null });
  const [isBlobReady, setIsBlobReady] = useState(false);
  const [buscar, setBuscar] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [ahora, setAhora] = useState(0);
  const [origen, setOrigen] = useState("");

  const cargar = useCallback(async () => {
    try {
      const res = await fetch("/api/kine/panel/codigos", { cache: "no-store", credentials: "same-origin" });
      if (res.status === 401) return setFase("login");
      if (res.status === 503) return setFase("sin-configurar");
      const data = (await res.json()) as { codigos: Cliente[]; versiones: Versiones; blob: boolean };
      setClientes(data.codigos);
      setVersiones(data.versiones);
      setIsBlobReady(data.blob === true);
      setAhora(Date.now());
      setFase("listo");
    } catch {
      setFase("sin-conexion");
    }
  }, []);

  useEffect(() => {
    setOrigen(window.location.origin);
    void cargar();
  }, [cargar]);

  const accion = useCallback(
    (code: string) => async (nombre: string, extra: Record<string, unknown> = {}): Promise<string | null> => {
      const res = await postJson("/api/kine/panel/codigos", { accion: nombre, codigo: code, ...extra });
      if (res.error === "Tenés que entrar con tu clave.") setFase("login");
      if (!res.ok) return res.error ?? "No se pudo hacer el cambio.";
      const nuevo = res.codigo as Cliente;
      setClientes((lista) => lista.map((c) => (c.code === nuevo.code ? nuevo : c)));
      return null;
    },
    [],
  );

  const visibles = useMemo(() => {
    const q = buscar.trim().toLowerCase();
    return clientes.filter((c) => {
      if (filtro === "activos" && c.status !== "activo") return false;
      if (filtro === "suspendidos" && c.status !== "suspendido") return false;
      return !q || `${c.name} ${c.code} ${c.note}`.toLowerCase().includes(q);
    });
  }, [clientes, buscar, filtro]);

  if (fase === "cargando") return <Centro><p className="text-kine-muted">Cargando…</p></Centro>;
  if (fase === "login") return <Login onEntrar={cargar} />;
  if (fase === "sin-configurar" || fase === "sin-conexion") {
    return (
      <Centro>
        <p className="max-w-md text-center text-kine-muted">
          {fase === "sin-configurar"
            ? "El panel todavía no está listo: faltan las claves o la base de datos en Vercel (ver el instructivo)."
            : "No hay conexión. Fijate que tengas internet."}
        </p>
        <button type="button" onClick={() => void cargar()} className="mt-4 rounded-xl bg-kine-primary px-4 py-2 font-semibold text-white">Probar de nuevo</button>
      </Centro>
    );
  }

  const suspendidos = clientes.filter((c) => c.status === "suspendido").length;
  const equiposActivados = clientes.reduce((n, c) => n + c.devices.length, 0);
  const usaronSemana = clientes.filter((c) => ahora - ultimoUso(c) < SEMANA_MS).length;

  return (
    <main className="min-h-dvh px-4 pb-16 pt-6">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <KineBrand size={32} />
            <span className="rounded-full bg-kine-navy px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Panel</span>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => void cargar()} className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-kine-muted hover:text-kine-navy">
              <RefreshCw className="h-4 w-4" /> Actualizar
            </button>
            <button type="button" onClick={async () => { await postJson("/api/kine/panel/sesion", {}, "DELETE"); setFase("login"); }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-kine-line bg-white px-3 py-2 text-sm font-semibold text-kine-navy">
              <LogOut className="h-4 w-4" /> Salir
            </button>
          </div>
        </header>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Numero titulo="Clientes" valor={clientes.length} />
          <Numero titulo="Suspendidos" valor={suspendidos} isAlerta={suspendidos > 0} />
          <Numero titulo="Equipos activados" valor={equiposActivados} />
          <Numero titulo="Lo usaron esta semana" valor={usaronSemana} />
        </dl>

        <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
          <div className="space-y-6">
            <NuevoCliente origen={origen} onCreado={(c) => setClientes((lista) => [c, ...lista])} />
            <Instaladores versiones={versiones} isBlobReady={isBlobReady} onSubido={() => void cargar()} />
          </div>
          <section>
            <div className="flex flex-wrap items-center gap-2">
              <label className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-kine-muted" />
                <input value={buscar} onChange={(e) => setBuscar(e.target.value)} placeholder="Buscar por nombre o código"
                  className="w-full rounded-xl border border-kine-line bg-white py-2.5 pl-9 pr-3 outline-none focus:border-kine-primary" />
              </label>
              {(["todos", "activos", "suspendidos"] as const).map((f) => (
                <button key={f} type="button" onClick={() => setFiltro(f)} aria-pressed={filtro === f}
                  className={`rounded-xl px-3 py-2 text-sm font-semibold capitalize ${filtro === f ? "bg-kine-navy text-white" : "bg-white text-kine-muted ring-1 ring-kine-line"}`}>
                  {f}
                </button>
              ))}
            </div>
            <div className="mt-4 space-y-4">
              {visibles.length === 0 && (
                <p className="rounded-3xl border border-dashed border-kine-line bg-white p-8 text-center text-kine-muted">
                  {clientes.length === 0 ? "Todavía no hay clientes. Creá el primero con «Nuevo cliente»." : "No hay clientes con esa búsqueda."}
                </p>
              )}
              {visibles.map((c) => (
                <ClienteCard key={c.code} cliente={c} ahora={ahora} origen={origen} onAccion={accion(c.code)} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function Centro({ children }: { children: React.ReactNode }) {
  return <main className="flex min-h-dvh flex-col items-center justify-center px-4"><KineBrand /><div className="mt-8 flex flex-col items-center">{children}</div></main>;
}

function Numero({ titulo, valor, isAlerta = false }: { titulo: string; valor: number; isAlerta?: boolean }) {
  return (
    <div className={`rounded-2xl border bg-white px-4 py-3 ${isAlerta ? "border-red-200" : "border-kine-line"}`}>
      <dt className="text-xs font-medium text-kine-muted">{titulo}</dt>
      <dd className={`font-kine-display text-3xl font-bold ${isAlerta ? "text-red-600" : "text-kine-navy"}`}>{valor}</dd>
    </div>
  );
}

function Login({ onEntrar }: { onEntrar: () => Promise<void> }) {
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setIsBusy(true);
    setError("");
    const res = await postJson("/api/kine/panel/sesion", { clave });
    setIsBusy(false);
    if (!res.ok) {
      setError(res.error ?? "No se pudo entrar.");
      return;
    }
    setClave("");
    await onEntrar();
  }

  return (
    <Centro>
      <form onSubmit={entrar} className="w-full max-w-sm rounded-3xl border border-kine-line bg-white p-6 shadow-[0_4px_24px_-12px_rgba(10,42,77,0.18)]">
        <h1 className="flex items-center gap-2 font-kine-display text-xl font-bold text-kine-navy"><KeyRound className="h-5 w-5 text-kine-primary" /> Panel de Nexus Kine</h1>
        <label htmlFor="clave" className="mt-4 block text-sm font-semibold text-kine-navy">Clave</label>
        <input id="clave" type="password" autoComplete="current-password" value={clave} onChange={(e) => setClave(e.target.value)}
          className="mt-1 w-full rounded-xl border border-kine-line px-3 py-3 outline-none focus:border-kine-primary" />
        {error && <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
        <button type="submit" disabled={isBusy || !clave} className="mt-4 w-full rounded-2xl bg-kine-primary px-4 py-3 font-kine-display font-semibold text-white disabled:opacity-50">
          {isBusy ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </Centro>
  );
}
