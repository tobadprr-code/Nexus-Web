"use client";

import {
  BarChart3,
  BrainCircuit,
  Globe,
  LayoutDashboard,
  MessageSquareText,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { SECTIONS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { AIVisual, AppVisual, BrowserVisual, ChartVisual, FlowVisual, PanelVisual } from "./ServiceVisuals";
import InView from "./ui/InView";
import { Stagger, StaggerItem } from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { spotlightMove } from "./ui/spotlight";

// Mismo orden que `services.items` en los archivos de idioma.
const ICONS: LucideIcon[] = [LayoutDashboard, Globe, MessageSquareText, BrainCircuit, BarChart3, Smartphone];

function CardHeader({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="relative z-[1]">
      <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-void text-brand">
        <Icon size={20} strokeWidth={1.8} aria-hidden />
      </span>
      <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{text}</p>
    </div>
  );
}

function BentoCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <article
      onPointerMove={spotlightMove}
      className={cn("spotlight card group relative flex h-full flex-col overflow-hidden p-6 sm:p-7", className)}
    >
      {children}
    </article>
  );
}

export default function Services() {
  const { t } = useLanguage();
  const s = t.services;
  const [systems, web, whatsapp, ai, dashboards, apps] = s.items;

  return (
    <section id={SECTIONS.services} className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading tag={s.tag} title={s.heading} subtitle={s.subtitle} />

        <InView>
          <Stagger className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6" gap={0.07}>
            {/* Automatizaciones con WhatsApp — tarjeta principal */}
            <StaggerItem className="md:col-span-2 lg:col-span-4">
              <BentoCard className="lg:flex-row lg:items-center lg:gap-6">
                <div className="lg:w-[42%] lg:shrink-0">
                  <CardHeader icon={ICONS[2]} title={whatsapp.title} text={whatsapp.text} />
                </div>
                <div className="relative z-[1] mt-9 flex-1 pb-5 lg:mt-0 lg:pb-3">
                  <FlowVisual copy={s.visuals.flow} />
                </div>
              </BentoCard>
            </StaggerItem>

            {/* Sistemas de gestión — tarjeta alta */}
            <StaggerItem className="lg:col-span-2 lg:row-span-2">
              <BentoCard>
                <CardHeader icon={ICONS[0]} title={systems.title} text={systems.text} />
                <div className="relative z-[1] mt-7 lg:mt-auto lg:pt-7">
                  <PanelVisual copy={s.visuals.panel} />
                </div>
              </BentoCard>
            </StaggerItem>

            {/* Páginas web */}
            <StaggerItem className="lg:col-span-2">
              <BentoCard className="!pb-0">
                <CardHeader icon={ICONS[1]} title={web.title} text={web.text} />
                <div className="relative z-[1] mt-7 flex-1">
                  <BrowserVisual />
                </div>
              </BentoCard>
            </StaggerItem>

            {/* IA */}
            <StaggerItem className="lg:col-span-2">
              <BentoCard>
                <CardHeader icon={ICONS[3]} title={ai.title} text={ai.text} />
                <div className="relative z-[1] mt-7 min-h-[7.5rem]">
                  <AIVisual copy={s.visuals.ai} />
                </div>
              </BentoCard>
            </StaggerItem>

            {/* Dashboards */}
            <StaggerItem className="lg:col-span-3">
              <BentoCard>
                <CardHeader icon={ICONS[4]} title={dashboards.title} text={dashboards.text} />
                <div className="relative z-[1] mt-7">
                  <ChartVisual copy={s.visuals.chart} />
                </div>
              </BentoCard>
            </StaggerItem>

            {/* Apps */}
            <StaggerItem className="md:col-span-2 lg:col-span-3">
              <BentoCard className="!pb-0">
                <CardHeader icon={ICONS[5]} title={apps.title} text={apps.text} />
                <div className="relative z-[1] mt-7 flex-1">
                  <AppVisual copy={s.visuals.app} />
                </div>
              </BentoCard>
            </StaggerItem>
          </Stagger>
        </InView>
      </div>
    </section>
  );
}
