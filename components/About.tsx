"use client";

import Image from "next/image";
import { Mail, MapPin, ShieldCheck, Target, Zap, type LucideIcon } from "lucide-react";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { EMAIL, GITHUB_URL, LOCATION, SECTIONS, buildWhatsAppUrl } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal, Stagger, StaggerItem } from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import SlashMark from "./ui/SlashMark";

const PILLAR_ICONS: LucideIcon[] = [Target, Zap, ShieldCheck];

/** Quién está detrás: el fundador, su forma de trabajar y los tres pilares. */
export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  const socials = [
    { href: buildWhatsAppUrl(t.whatsapp.defaultMessage), label: "WhatsApp", icon: FaWhatsapp, external: true },
    { href: `mailto:${EMAIL}`, label: "Email", icon: Mail, external: false },
    { href: GITHUB_URL, label: "GitHub", icon: FaGithub, external: true },
  ];

  return (
    <section id={SECTIONS.about} className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Foto */}
          <Reveal className="lg:sticky lg:top-28 lg:col-span-5" y={30}>
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <SlashMark className="absolute -left-5 -top-6 h-12 w-auto text-brand/80 sm:-left-8" />
              <div className="relative aspect-[1159/1358] overflow-hidden rounded-[28px] border border-white/10 bg-surface">
                <Image
                  src="/team/tobias-nexus.webp"
                  alt="Tobias Britez, fundador de NEXUS Dev"
                  fill
                  sizes="(min-width: 1024px) 460px, 90vw"
                  className="object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-2xl font-semibold tracking-[-0.03em] text-ink">Tobias Britez</p>
                  <p className="mt-1 text-sm text-brand">{a.role}</p>
                  <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                    <MapPin size={12} className="shrink-0" aria-hidden />
                    {LOCATION}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Texto */}
          <div className="lg:col-span-7">
            <SectionHeading tag={a.tag} title={a.heading} />

            <Reveal delay={0.1}>
              <p className="mt-7 text-lg leading-relaxed text-ink-muted">{a.bio1}</p>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">{a.bio2}</p>
            </Reveal>

            <Stagger className="mt-10 divide-y divide-white/[0.07] border-y border-white/[0.07]" gap={0.09}>
              {a.pillars.map((pillar, i) => {
                const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
                return (
                  <StaggerItem key={pillar.title} className="flex gap-5 py-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-surface text-brand">
                      <Icon size={20} strokeWidth={1.8} aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">{pillar.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{pillar.text}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>

            <Reveal delay={0.1} className="mt-8 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-ink-muted transition-colors duration-200 hover:border-brand/60 hover:text-brand"
                >
                  <s.icon size={18} aria-hidden />
                </a>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
