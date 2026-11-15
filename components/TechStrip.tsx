"use client";

import type { IconType } from "react-icons";
import { Plug, Server } from "lucide-react";
import {
  SiClaude,
  SiGithub,
  SiJavascript,
  SiMercadopago,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiWhatsapp,
} from "react-icons/si";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import InView from "./ui/InView";
import Marquee from "./ui/Marquee";
import { Reveal } from "./ui/Reveal";
import { Eyebrow } from "./ui/SectionHeading";

type Tech = { label: string; icon: IconType | typeof Plug };

const ROW_1: Tech[] = [
  { label: "Next.js", icon: SiNextdotjs },
  { label: "React", icon: SiReact },
  { label: "TypeScript", icon: SiTypescript },
  { label: "Tailwind CSS", icon: SiTailwindcss },
  { label: "JavaScript", icon: SiJavascript },
  { label: "PHP", icon: SiPhp },
  { label: "MySQL", icon: SiMysql },
  { label: "PostgreSQL", icon: SiPostgresql },
];

const ROW_2: Tech[] = [
  { label: "WhatsApp API", icon: SiWhatsapp },
  { label: "n8n", icon: SiN8N },
  { label: "Evolution API", icon: Plug },
  { label: "Claude AI", icon: SiClaude },
  { label: "Mercado Pago", icon: SiMercadopago },
  { label: "GitHub", icon: SiGithub },
  { label: "Vercel", icon: SiVercel },
  { label: "VPS", icon: Server },
];

function TechChip({ tech }: { tech: Tech }) {
  const Icon = tech.icon;
  return (
    <span className="flex shrink-0 items-center gap-2.5 rounded-full border border-white/[0.08] bg-surface px-5 py-3 text-[15px] font-medium text-ink-muted transition-colors duration-200 hover:border-brand/40 hover:text-ink">
      <Icon size={17} className="shrink-0" aria-hidden />
      {tech.label}
    </span>
  );
}

/** Franja compacta con el stack: da respaldo técnico sin ocupar una sección entera. */
export default function TechStrip() {
  const { t } = useLanguage();
  const ts = t.techstack;

  return (
    <section id="tecnologias" className="relative py-16 sm:py-20">
      <div className="container-x">
        <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <Eyebrow>{ts.tag}</Eyebrow>
          <p className="max-w-md text-[17px] leading-snug text-ink-muted sm:text-right">{ts.heading}</p>
        </Reveal>
      </div>

      <InView className="mask-edges-x mt-9 space-y-3">
        <Marquee duration={46} gap="0.75rem">
          {ROW_1.map((tech) => (
            <TechChip key={tech.label} tech={tech} />
          ))}
        </Marquee>
        <Marquee duration={52} gap="0.75rem" reverse>
          {ROW_2.map((tech) => (
            <TechChip key={tech.label} tech={tech} />
          ))}
        </Marquee>
      </InView>
    </section>
  );
}
