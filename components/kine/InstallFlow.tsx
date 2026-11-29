"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Copy, Download, Monitor, Tablet } from "lucide-react";
import { Card, CodeInput, ErrorBox, PrimaryButton, Shell, copyText, formatSize, postJson, readSavedCode, saveCode, waLink } from "./ui";

interface Archivo {
  tamano: number;
  subido: number;
}

interface Ready {
  token: string;
  name: string;
  code: string;
  pc: Archivo | null;
  tablet: Archivo | null;
}

type Equipo = "pc" | "tablet";

const PASOS: Record<Equipo, React.ReactNode[]> = {
  pc: [
    <>Tocá <b>Bajar para la compu</b>: se baja <b>NexusKine-Setup.exe</b>.</>,
    <>Abrilo. Si Windows avisa «Windows protegió su PC», tocá <b>Más información → Ejecutar de todas formas</b> (pasa con los programas que no son de una empresa grande).</>,
    <>Tocá <b>Siguiente → Instalar → Finalizar</b>. No hace falta internet ni instalar otra cosa.</>,
    <>Abrí <b>Nexus Kine</b> desde el ícono del escritorio y poné tu código para activarlo.</>,
  ],
  tablet: [
    <>Desde la tablet, tocá <b>Bajar para la tablet</b>: se baja <b>NexusKine-Tablet.apk</b>.</>,
    <>Tocá el archivo. Si la tablet pide permiso, tocá <b>Configuración → Permitir de esta fuente</b>, volvé y tocá <b>Instalar</b>.</>,
    <>Si aparece Play Protect: <b>Más detalles → Instalar de todas formas</b> (pasa con las apps que no vienen de Play Store).</>,
    <>Abrí <b>Nexus Kine</b> y poné tu código para activarlo.</>,
  ],
};

/** Instalar Nexus Kine: el consultorio pone su código, baja el instalador de la compu o la tablet y ve cómo seguir. */
export function InstallFlow() {
  const params = useSearchParams();
  const [code, setCode] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");
  const [ready, setReady] = useState<Ready | null>(null);
  const [first, setFirst] = useState<Equipo>("pc");
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    setCode((params.get("c") ?? readSavedCode()).toUpperCase());
    setFirst(/android/i.test(navigator.userAgent) ? "tablet" : "pc");
  }, [params]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsBusy(true);
    setError("");
    const res = await postJson("/api/kine/instalar/validar", { codigo: code });
    setIsBusy(false);
    if (!res.ok) {
      setError(res.error ?? "No se pudo validar el código.");
      return;
    }
    const clean = code.trim().toUpperCase();
    saveCode(clean);
    setReady({
      token: String(res.token),
      name: String(res.nombre ?? ""),
      code: clean,
      pc: (res.pc as Archivo | null) ?? null,
      tablet: (res.tablet as Archivo | null) ?? null,
    });
  }

  if (ready) {
    const order: Equipo[] = first === "tablet" ? ["tablet", "pc"] : ["pc", "tablet"];
    return (
      <Shell title={ready.name ? `¡Hola, ${ready.name}!` : "¡Listo!"} subtitle="Tu código es válido. Elegí dónde vas a usar Nexus Kine: en la compu, en la tablet o en las dos." wide>
        <div className="grid gap-5 md:grid-cols-2">
          {order.map((equipo) => (
            <EquipoCard key={equipo} equipo={equipo} archivo={ready[equipo]} token={ready.token} isFirst={equipo === order[0]} />
          ))}
        </div>
        <Card className="mx-auto mt-6 max-w-xl">
          <p className="text-base leading-relaxed text-kine-muted">
            Al abrir Nexus Kine por primera vez te pide <b className="text-kine-navy">este mismo código</b> (una vez en cada compu o tablet):
          </p>
          <button
            type="button"
            onClick={async () => setIsCopied(await copyText(ready.code))}
            className="mt-3 flex w-full items-center justify-between gap-3 rounded-2xl border border-kine-primary/30 bg-kine-primary/5 px-4 py-3 text-left"
          >
            <span className="font-kine-display text-xl font-bold tracking-[0.1em] text-kine-primary">{ready.code}</span>
            <span className="flex items-center gap-1.5 text-sm font-semibold text-kine-navy">
              {isCopied ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              {isCopied ? "Copiado" : "Copiar"}
            </span>
          </button>
          <p className="mt-3 text-sm text-kine-muted">El link de descarga sirve media hora. Si vence, volvé a poner tu código.</p>
        </Card>
      </Shell>
    );
  }

  return (
    <Shell title="Instalá Nexus Kine" subtitle="Poné el código que te pasamos cuando contrataste el sistema.">
      <Card>
        <form onSubmit={handleSubmit}>
          <label htmlFor="codigo" className="font-kine-display text-lg font-semibold text-kine-navy">Tu código</label>
          <CodeInput id="codigo" value={code} onChange={setCode} />
          <ErrorBox message={error} />
          <div className="mt-5">
            <PrimaryButton type="submit" disabled={isBusy || code.trim().length < 8}>
              {isBusy ? "Revisando…" : "Seguir"}
            </PrimaryButton>
          </div>
        </form>
      </Card>
      <p className="mt-6 text-center text-sm text-kine-muted">
        ¿No tenés código?{" "}
        <a href={waLink("Hola! Vi la web de Nexus Kine y quiero probarlo en mi consultorio.")} target="_blank" rel="noopener noreferrer" className="font-semibold text-kine-primary hover:underline">
          Escribinos por WhatsApp
        </a>{" "}
        · <Link href="/kine" className="font-semibold text-kine-primary hover:underline">Ver qué hace</Link>
      </p>
    </Shell>
  );
}

function EquipoCard({ equipo, archivo, token, isFirst }: { equipo: Equipo; archivo: Archivo | null; token: string; isFirst: boolean }) {
  const isPc = equipo === "pc";
  const Icon = isPc ? Monitor : Tablet;
  return (
    <Card className={isFirst ? "ring-2 ring-kine-primary/25" : ""}>
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-kine-primary/10 text-kine-primary">
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <h2 className="font-kine-display text-xl font-bold text-kine-navy">{isPc ? "Para la compu" : "Para la tablet"}</h2>
          <p className="text-sm text-kine-muted">{isPc ? "Windows 10 u 11" : "Android 9 o más nuevo"}</p>
        </div>
      </div>
      {archivo ? (
        <a
          href={`/api/kine/instalar/descargar?t=${encodeURIComponent(token)}&p=${equipo}`}
          className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-kine-primary px-5 py-3 font-kine-display text-lg font-semibold text-white transition hover:bg-kine-dark"
        >
          <Download className="h-5 w-5" /> {isPc ? "Bajar para la compu" : "Bajar para la tablet"}
        </a>
      ) : (
        <p className="mt-5 rounded-2xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
          Todavía no está disponible para bajar. Escribinos por WhatsApp y te lo pasamos.
        </p>
      )}
      {archivo && archivo.tamano > 0 && <p className="mt-2 text-center text-sm text-kine-muted">Pesa {formatSize(archivo.tamano)}</p>}
      <ol className="mt-5 space-y-3">
        {PASOS[equipo].map((paso, i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-kine-text">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-kine-navy text-xs font-bold text-white">{i + 1}</span>
            <span>{paso}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
}
