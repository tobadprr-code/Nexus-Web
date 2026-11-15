"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { BellRing, CalendarCheck, Check, CreditCard, Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/cn";
import type { Translations } from "@/lib/i18n/types";
import { BrowserFrame } from "./ui/Frames";
import SlashMark from "./ui/SlashMark";

type Visuals = Translations["services"]["visuals"];

/* ------------------------------------------------------------------ */
/* 1. Automatización: mensaje → NEXUS → turnos / cobros / avisos       */
/* ------------------------------------------------------------------ */

const FLOW_PATHS = [
  "M96 150 H262",
  "M338 150 C 420 150, 420 54, 506 54",
  "M338 150 H506",
  "M338 150 C 420 150, 420 246, 506 246",
];
const FLOW_DELAYS = ["0s", "1.1s", "1.25s", "1.4s"];
const OUTPUT_ICONS = [CalendarCheck, CreditCard, BellRing];
const OUTPUT_TOP = ["18%", "50%", "82%"];

function NodeLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-dim sm:text-[10px]">
      {children}
    </span>
  );
}

export function FlowVisual({ copy }: { copy: Visuals["flow"] }) {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-[32rem] sm:aspect-[2/1]">
      <svg
        viewBox="0 0 600 300"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden
        className="absolute inset-0 h-full w-full"
      >
        {FLOW_PATHS.map((d, i) => (
          <g key={d}>
            <path d={d} stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path
              d={d}
              pathLength={100}
              stroke="#b4ec00"
              strokeWidth="2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="beam-path"
              style={{ "--d": FLOW_DELAYS[i] } as CSSProperties}
            />
          </g>
        ))}
      </svg>

      {/* Cliente */}
      <div className="absolute left-[10.7%] top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="grid h-11 w-11 place-items-center rounded-full border border-wa-green/40 bg-surface-2 text-wa-green sm:h-14 sm:w-14">
          <FaWhatsapp className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
        </span>
        <NodeLabel>{copy.client}</NodeLabel>
      </div>

      {/* Núcleo */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span
          aria-hidden
          className="ring h-[5.5rem] w-[5.5rem] sm:h-[7rem] sm:w-[7rem]"
          style={{ "--o": 0.5 } as CSSProperties}
        />
        <span className="relative grid h-14 w-14 place-items-center rounded-full border border-brand/50 bg-[radial-gradient(circle_at_30%_25%,#26320a,#0d0f0e)] text-brand shadow-[0_0_40px_-6px_rgba(180,236,0,0.55)] sm:h-[4.75rem] sm:w-[4.75rem]">
          <SlashMark className="h-3.5 w-auto sm:h-[1.1rem]" />
        </span>
        <NodeLabel>{copy.core}</NodeLabel>
      </div>

      {/* Salidas */}
      {copy.outputs.map((label, i) => {
        const Icon = OUTPUT_ICONS[i % OUTPUT_ICONS.length];
        return (
          <div
            key={label}
            className="absolute left-[90%] -translate-x-1/2 -translate-y-1/2"
            style={{ top: OUTPUT_TOP[i % OUTPUT_TOP.length] }}
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-surface-2 text-ink sm:h-11 sm:w-11">
              <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden />
            </span>
            <NodeLabel>{label}</NodeLabel>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Sistema de gestión: mini panel con avisos que se envían solos    */
/* ------------------------------------------------------------------ */

const PANEL_ROWS = [
  { name: "Lucía G.", initials: "LG", days: 2 },
  { name: "Martín P.", initials: "MP", days: 3 },
  { name: "Sofía R.", initials: "SR", days: 5 },
];

export function PanelVisual({ copy }: { copy: Visuals["panel"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  // 0 = ninguno enviado … 3 = todos; 4 = pausa antes de reiniciar
  const [sent, setSent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => setSent((s) => (s + 1) % (PANEL_ROWS.length + 2)), 1500);
    return () => window.clearInterval(id);
  }, [inView]);

  return (
    <div ref={ref} className="rounded-2xl border border-white/[0.08] bg-void/70 p-3.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-dim">{copy.title}</span>
        <span className="chip !py-0.5 !text-[10px]">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          {copy.today}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-white/[0.07] bg-surface px-3 py-2.5">
          <p className="text-[1.6rem] font-semibold leading-none tracking-tight text-ink">128</p>
          <p className="mt-1.5 text-[11px] text-ink-dim">{copy.members}</p>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-surface px-3 py-2.5">
          <p className="text-[1.6rem] font-semibold leading-none tracking-tight text-brand">94%</p>
          <p className="mt-1.5 text-[11px] text-ink-dim">{copy.upToDate}</p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full origin-left rounded-full bg-brand"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: inView ? 0.94 : 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>

      <p className="mb-2 mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-dim">{copy.due}</p>
      <ul className="space-y-1.5">
        {PANEL_ROWS.map((row, i) => {
          const done = i < sent;
          return (
            <li key={row.name} className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-surface px-2.5 py-2">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/[0.07] font-mono text-[9.5px] text-ink-muted">
                {row.initials}
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[12.5px] font-medium text-ink">{row.name}</span>
                <span className="block truncate text-[10.5px] text-ink-dim">{copy.dueIn(row.days)}</span>
              </span>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition-colors duration-300",
                  done ? "bg-brand/15 text-brand" : "bg-white/[0.07] text-ink-muted",
                )}
              >
                {done ? <Check size={11} strokeWidth={3} aria-hidden /> : <FaWhatsapp size={11} aria-hidden />}
                {done ? copy.sent : copy.notify}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Páginas web: captura real dentro de un navegador                 */
/* ------------------------------------------------------------------ */

export function BrowserVisual() {
  return (
    <div className="relative h-full min-h-[11rem]">
      <BrowserFrame
        label="yasitravel.com"
        secure
        className="absolute left-0 top-0 w-[118%] transition-transform duration-700 ease-out group-hover:-translate-y-1.5"
      >
        <div className="relative aspect-[16/10]">
          <Image
            src="/screenshots/yasi-travel-hero.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 420px, 90vw"
            className="object-cover object-left-top"
          />
        </div>
      </BrowserFrame>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. IA: entiende el mensaje y arma la respuesta                      */
/* ------------------------------------------------------------------ */

export function AIVisual({ copy }: { copy: Visuals["ai"] }) {
  return (
    <div className="space-y-3">
      <div className="w-fit max-w-full rounded-2xl rounded-tl-md bg-wa-in px-3.5 py-2.5 text-[13px] leading-snug text-white/90">
        {copy.message}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {copy.tags.map(([key, value], i) => (
          <span
            key={key}
            className="tag-cycle inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-surface-2 px-2.5 py-1 text-[11.5px]"
            style={{ "--d": `${i * 0.45}s` } as CSSProperties}
          >
            <span className="text-ink-dim">{key}</span>
            <span className="font-medium text-ink">{value}</span>
          </span>
        ))}
        <span
          className="tag-cycle inline-flex items-center gap-1.5 rounded-full bg-brand px-2.5 py-1 text-[11.5px] font-semibold text-brand-ink"
          style={{ "--d": `${copy.tags.length * 0.45 + 0.25}s` } as CSSProperties}
        >
          <Sparkles size={12} aria-hidden />
          {copy.ready}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Dashboards: gráfico que se dibuja al entrar en pantalla          */
/* ------------------------------------------------------------------ */

const CHART_LINE = "M0 78 C 30 70, 45 40, 75 46 S 120 82, 150 60 S 195 14, 225 30 S 270 58, 300 22";
const CHART_AREA = `${CHART_LINE} L300 110 L0 110 Z`;

export function ChartVisual({ copy }: { copy: Visuals["chart"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <div ref={ref}>
      <div className="flex gap-1.5">
        {copy.tabs.map((tab, i) => (
          <span
            key={tab}
            className={cn(
              "rounded-full px-3 py-1 text-[11.5px] font-medium",
              i === 0 ? "bg-brand/15 text-brand" : "bg-white/[0.05] text-ink-dim",
            )}
          >
            {tab}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 300 112" preserveAspectRatio="none" fill="none" aria-hidden className="mt-4 h-28 w-full overflow-visible">
        <defs>
          <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b4ec00" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#b4ec00" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[28, 56, 84].map((y) => (
          <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
        ))}
        <motion.path
          d={CHART_AREA}
          fill="url(#chart-fill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
        />
        <motion.path
          d={CHART_LINE}
          stroke="#b4ec00"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: inView ? 1 : 0 }}
          transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-ink-dim">
        {copy.days.map((day, i) => (
          <span key={`${day}-${i}`}>{day}</span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Apps móviles: dos pantallas + notificación                       */
/* ------------------------------------------------------------------ */

function MiniPhone({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("w-[7.25rem] rounded-[1.35rem] border border-white/[0.14] bg-[#101211] p-1", className)}>
      <div className="relative h-[11.5rem] overflow-hidden rounded-[1.1rem] bg-void">{children}</div>
    </div>
  );
}

export function AppVisual({ copy }: { copy: Visuals["app"] }) {
  return (
    <div className="relative flex h-full min-h-[10.5rem] items-end justify-center gap-3">
      <MiniPhone className="translate-y-9 -rotate-6">
        <div className="space-y-2 p-2.5 pt-4">
          <div className="h-2 w-10 rounded-full bg-white/15" />
          <div className="h-12 rounded-lg bg-brand/15" />
          <div className="h-2 w-16 rounded-full bg-white/10" />
          <div className="h-2 w-12 rounded-full bg-white/10" />
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <div className="h-8 rounded-md bg-white/[0.07]" />
            <div className="h-8 rounded-md bg-white/[0.07]" />
          </div>
        </div>
      </MiniPhone>
      <MiniPhone className="translate-y-5 rotate-3">
        <div className="space-y-2 p-2.5 pt-4">
          <div className="flex items-center gap-1.5">
            <div className="h-5 w-5 rounded-full bg-white/15" />
            <div className="h-2 w-12 rounded-full bg-white/15" />
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-1.5 rounded-md bg-white/[0.05] p-1.5">
              <div className="h-4 w-4 rounded bg-brand/25" />
              <div className="h-1.5 flex-1 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </MiniPhone>

      {/* El contenedor centra; la animación (que usa transform) va en el hijo */}
      <div className="absolute left-1/2 top-1 z-10 -translate-x-1/2">
        <div className="toast-cycle flex items-center gap-2 whitespace-nowrap rounded-2xl border border-white/10 bg-surface-2/95 py-2 pl-2 pr-3.5 shadow-[0_16px_30px_-14px_rgba(0,0,0,0.9)]">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand text-brand-ink">
            <Check size={14} strokeWidth={3} aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block text-[12px] font-semibold text-ink">{copy.toast}</span>
            <span className="block text-[10.5px] text-ink-dim">{copy.detail}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
