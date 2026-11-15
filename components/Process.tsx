"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ClipboardList, Cog, Rocket, Target, type LucideIcon } from "lucide-react";
import { SECTIONS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Stagger, StaggerItem } from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const ICONS: LucideIcon[] = [Target, ClipboardList, Cog, Rocket];

/** Nodo de la línea de tiempo: se enciende cuando el progreso del scroll lo alcanza. */
function StepNode({ index, total, progress }: { index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total;
  const glow = useTransform(progress, [start, start + 0.1], [0, 1]);
  const scale = useTransform(progress, [start, start + 0.1], [0.6, 1]);

  return (
    <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/[0.12] bg-void">
      <motion.span
        aria-hidden
        style={{ opacity: glow, scale }}
        className="absolute inset-0 rounded-full border border-brand bg-brand/15 shadow-[0_0_24px_-4px_rgba(180,236,0,0.7)]"
      />
      <span className="relative font-mono text-xs font-medium text-ink">{String(index + 1).padStart(2, "0")}</span>
    </span>
  );
}

export default function Process() {
  const { t } = useLanguage();
  const p = t.process;
  const trackRef = useRef<HTMLDivElement>(null);

  // La línea se va "llenando" a medida que la sección cruza la pantalla.
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 0.8", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <section id={SECTIONS.process} className="relative py-24 sm:py-32">
      <div aria-hidden className="bg-dots mask-radial-center pointer-events-none absolute inset-0 opacity-60" />

      <div className="container-x relative">
        <SectionHeading tag={p.tag} title={p.heading} subtitle={p.subtitle} />

        <div ref={trackRef} className="relative mt-16">
          {/* Línea de tiempo: vertical en móvil, horizontal en escritorio */}
          <div aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-white/[0.09] lg:bottom-auto lg:left-0 lg:right-0 lg:top-5 lg:h-px lg:w-auto">
            <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-gradient-to-b from-brand to-brand/40 lg:hidden" />
            <motion.div style={{ scaleX: progress }} className="hidden h-full w-full origin-left bg-gradient-to-r from-brand to-brand/40 lg:block" />
          </div>

          <Stagger className="relative grid gap-10 lg:grid-cols-4 lg:gap-6" gap={0.1}>
            {p.steps.map((step, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <StaggerItem key={step.title} className="flex gap-6 lg:block">
                  <StepNode index={i} total={p.steps.length} progress={progress} />
                  <div className="min-w-0 flex-1 pb-1 lg:mt-8 lg:pr-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-surface text-brand">
                      <Icon size={20} strokeWidth={1.8} aria-hidden />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink">{step.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">{step.text}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
