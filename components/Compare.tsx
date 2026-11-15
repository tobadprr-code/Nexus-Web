"use client";

import { ArrowRight, Check, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal } from "./ui/Reveal";
import ScrollWords from "./ui/ScrollWords";
import SectionHeading from "./ui/SectionHeading";
import SlashMark from "./ui/SlashMark";

/** El problema y la solución lado a lado: cómo se trabaja hoy vs. con NEXUS. */
export default function Compare() {
  const { t } = useLanguage();
  const c = t.compare;

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading tag={c.tag} title={c.heading} subtitle={c.subtitle} />

        <div className="relative mt-14 grid gap-4 lg:grid-cols-2 lg:gap-5">
          <Reveal>
            <div className="card h-full p-7 sm:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">{c.beforeTitle}</p>
              <ul className="mt-7 space-y-5">
                {c.beforeItems.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/10 text-ink-dim">
                      <X size={12} strokeWidth={2.5} aria-hidden />
                    </span>
                    <span className="text-[17px] leading-snug text-ink-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="border-beam grain relative h-full overflow-hidden rounded-3xl border border-brand/25 bg-[linear-gradient(160deg,rgba(180,236,0,0.1),rgba(180,236,0,0.02)_45%,#0d0f0e)] p-7 sm:p-9">
              <p className="relative z-[1] flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-brand">
                <SlashMark className="h-2.5 w-auto" />
                {c.afterTitle}
              </p>
              <ul className="relative z-[1] mt-7 space-y-5">
                {c.afterItems.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-brand-ink">
                      <Check size={13} strokeWidth={3} aria-hidden />
                    </span>
                    <span className="text-[17px] font-medium leading-snug text-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-void text-brand shadow-[0_0_0_6px_#070808] lg:grid"
          >
            <ArrowRight size={18} />
          </span>
        </div>

        <ScrollWords
          text={c.mission}
          className="mx-auto mt-20 max-w-4xl text-center text-[1.6rem] font-medium leading-[1.25] tracking-[-0.025em] text-ink sm:mt-24 sm:text-[2.1rem]"
        />
      </div>
    </section>
  );
}
