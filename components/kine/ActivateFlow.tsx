"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Copy, Monitor, Send, Tablet } from "lucide-react";
import { Card, CodeInput, ErrorBox, PrimaryButton, Shell, copyText, postJson, readSavedCode, saveCode } from "./ui";

type Equipo = "pc" | "tablet";

interface Done {
  license: string;
  isNew: boolean;
  used: number;
  equipos: number;
}

/** "abcd ef01..." → "ABCD-EF01-2345-6789" mientras se escribe. */
function formatKey(raw: string): string {
  const clean = raw.toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 16);
  return (clean.match(/.{1,4}/g) ?? []).join("-");
}

/**
 * Activar un equipo SIN internet: desde el celular se pone el código y la clave que muestra Nexus Kine
 * en ese equipo, y se pega en el equipo el código de activación que da esta página.
 * (Con internet no hace falta: Nexus Kine se activa solo con el código.)
 */
export function ActivateFlow() {
  const params = useSearchParams();
  const [code, setCode] = useState("");
  const [device, setDevice] = useState("");
  const [equipo, setEquipo] = useState<Equipo>("pc");
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    setCode((params.get("c") ?? readSavedCode()).toUpperCase());
    setDevice(formatKey(params.get("d") ?? ""));
    if (params.get("t") === "tablet") setEquipo("tablet");
  }, [params]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsBusy(true);
    setError("");
    const res = await postJson("/api/kine/activar", { codigo: code, dispositivo: device, tipo: equipo, modelo: equipo === "pc" ? "Compu (activada a mano)" : "Tablet (activada a mano)" });
    setIsBusy(false);
    if (!res.ok) {
      setError(res.error ?? "No se pudo activar.");
      return;
    }
    saveCode(code.trim().toUpperCase());
    setDone({ license: String(res.licencia), isNew: res.nueva === true, used: Number(res.usados) || 1, equipos: Number(res.equipos) || 1 });
  }

  if (done) {
    const place = done.isNew
      ? `Ese equipo ocupa ${done.used} de ${done.equipos} ${done.equipos === 1 ? "lugar" : "lugares"} de tu código.`
      : "Ese equipo ya estaba activado con tu código: no ocupó otro lugar.";
    return (
      <Shell title="¡Listo! Falta pegarlo en el equipo" subtitle={place}>
        <Card>
          <ol className="space-y-3 text-[15px] leading-relaxed">
            <li><b>1.</b> Copiá este código de activación (o mandátelo por WhatsApp para tenerlo en el equipo).</li>
            <li><b>2.</b> En Nexus Kine, en la pantalla «Activá Nexus Kine», abrí <b>¿Este equipo no tiene internet?</b></li>
            <li><b>3.</b> Pegalo y tocá <b>Activar con ese código</b>.</li>
          </ol>
          <p className="mt-4 break-all rounded-2xl bg-kine-bg px-4 py-3 font-mono text-xs leading-relaxed text-kine-navy">{done.license}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={async () => setIsCopied(await copyText(done.license))}
              className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-kine-primary px-4 py-2 font-semibold text-white transition hover:bg-kine-dark"
            >
              {isCopied ? <CheckCircle2 className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
              {isCopied ? "Copiado" : "Copiar"}
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(done.license)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-kine-line px-4 py-2 font-semibold text-kine-navy transition hover:border-kine-primary"
            >
              <Send className="h-5 w-5" /> Mandar por WhatsApp
            </a>
          </div>
        </Card>
      </Shell>
    );
  }

  return (
    <Shell title="Activar un equipo sin internet" subtitle="Si la compu o la tablet tiene internet, no hace falta esta página: Nexus Kine se activa solo cuando ponés tu código.">
      <Card>
        <form onSubmit={handleSubmit}>
          <label htmlFor="codigo" className="font-kine-display text-lg font-semibold text-kine-navy">Tu código</label>
          <CodeInput id="codigo" value={code} onChange={setCode} />

          <label htmlFor="clave" className="mt-5 block font-kine-display text-lg font-semibold text-kine-navy">Clave del equipo</label>
          <p className="text-sm text-kine-muted">La ves en Nexus Kine, en «¿Este equipo no tiene internet?».</p>
          <CodeInput id="clave" value={device} onChange={(v) => setDevice(formatKey(v))} placeholder="ABCD-EF01-2345-6789" maxLength={19} />

          <fieldset className="mt-5">
            <legend className="font-kine-display text-lg font-semibold text-kine-navy">¿Qué equipo es?</legend>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {(["pc", "tablet"] as const).map((op) => {
                const Icon = op === "pc" ? Monitor : Tablet;
                const isOn = equipo === op;
                return (
                  <button
                    key={op}
                    type="button"
                    onClick={() => setEquipo(op)}
                    aria-pressed={isOn}
                    className={`flex min-h-12 items-center justify-center gap-2 rounded-2xl border px-3 font-semibold transition ${isOn ? "border-kine-primary bg-kine-primary/10 text-kine-primary" : "border-kine-line text-kine-muted hover:border-kine-primary/50"}`}
                  >
                    <Icon className="h-5 w-5" /> {op === "pc" ? "Compu" : "Tablet"}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <ErrorBox message={error} />
          <div className="mt-6">
            <PrimaryButton type="submit" disabled={isBusy || code.trim().length < 8 || device.length < 19}>
              {isBusy ? "Activando…" : "Dame el código de activación"}
            </PrimaryButton>
          </div>
        </form>
      </Card>
      <p className="mt-6 text-center text-sm text-kine-muted">
        ¿Todavía no lo instalaste? <Link href="/kine/instalar" className="font-semibold text-kine-primary hover:underline">Instalá Nexus Kine</Link>
      </p>
    </Shell>
  );
}
