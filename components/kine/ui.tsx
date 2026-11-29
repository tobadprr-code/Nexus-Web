"use client";

import Image from "next/image";
import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/constants";

/** Logo + nombre, como en el sistema. */
export function KineBrand({ size = 36, href = "/kine" }: { size?: number; href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5" aria-label="Nexus Kine, página principal">
      <Image src="/kine/logo.png" alt="" width={Math.round(size * 1.26)} height={size} priority />
      <span className="font-kine-display text-xl font-bold tracking-tight text-kine-navy">
        Nexus <span className="font-semibold text-kine-primary">Kine</span>
      </span>
    </Link>
  );
}

/** Marco de las páginas de instalar, activar y panel: logo, título y contenido centrado. */
export function Shell({ title, subtitle, children, wide = false }: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <main className="min-h-dvh px-4 pb-16 pt-8 sm:pt-12">
      <div className={`mx-auto ${wide ? "max-w-5xl" : "max-w-lg"}`}>
        <div className="flex justify-center">
          <KineBrand />
        </div>
        <h1 className="mt-8 text-center font-kine-display text-3xl font-bold leading-tight text-kine-navy sm:text-4xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-3 max-w-md text-center text-base leading-relaxed text-kine-muted">{subtitle}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </main>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-3xl border border-kine-line bg-white p-6 shadow-[0_4px_24px_-12px_rgba(10,42,77,0.18)] ${className}`}>{children}</div>;
}

export function PrimaryButton({ children, disabled = false, type = "button", onClick }: {
  children: React.ReactNode;
  disabled?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-kine-primary px-5 py-3 font-kine-display text-lg font-semibold text-white transition hover:bg-kine-dark active:scale-[0.99] disabled:opacity-50"
    >
      {children}
    </button>
  );
}

export function ErrorBox({ message }: { message: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-base font-medium text-red-700">
      {message}
    </p>
  );
}

/** Campo para el código: letras grandes, mayúsculas y sin autocorrector. */
export function CodeInput({ value, onChange, id, placeholder = "KINE-XXXX-XXXX", maxLength = 20 }: {
  value: string;
  onChange: (v: string) => void;
  id: string;
  placeholder?: string;
  maxLength?: number;
}) {
  return (
    <input
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value.toUpperCase())}
      placeholder={placeholder}
      autoComplete="off"
      autoCapitalize="characters"
      autoCorrect="off"
      spellCheck={false}
      maxLength={maxLength}
      className="mt-2 w-full rounded-2xl border border-kine-line bg-kine-bg px-4 py-4 text-center font-kine-display text-2xl font-bold tracking-[0.12em] text-kine-navy outline-none placeholder:text-kine-muted/40 focus:border-kine-primary focus:bg-white"
    />
  );
}

/** Copia al portapapeles; si el navegador no deja, usa el método viejo. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // sigue con el método viejo
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(area);
  return ok;
}

export interface ApiResult {
  ok: boolean;
  error?: string;
  [key: string]: unknown;
}

/** Pedido con JSON a una ruta de la propia web; devuelve la respuesta ya leída. */
export async function postJson(url: string, body: Record<string, unknown>, method = "POST"): Promise<ApiResult> {
  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      credentials: "same-origin",
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    return { ...data, ok: res.ok && data.ok === true };
  } catch {
    return { ok: false, error: "No hay conexión. Fijate que tengas internet y probá de nuevo." };
  }
}

const SAVED_CODE_KEY = "kine_codigo";

export function readSavedCode(): string {
  try {
    return localStorage.getItem(SAVED_CODE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveCode(code: string): void {
  try {
    localStorage.setItem(SAVED_CODE_KEY, code);
  } catch {
    // sin almacenamiento (modo incógnito): no pasa nada
  }
}

export const waLink = (text: string): string => buildWhatsAppUrl(text);

/** "38,2 MB" */
export function formatSize(bytes: number): string {
  if (!bytes) return "";
  return `${(bytes / 1024 / 1024).toLocaleString("es-AR", { maximumFractionDigits: 1 })} MB`;
}
