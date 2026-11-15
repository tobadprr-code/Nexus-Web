"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { SECTIONS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { DEMOS_META, PRODUCTS_META, TONE_DOT, WEBS_META, type Project } from "@/lib/projects";
import ProjectModal from "./ProjectModal";
import { BrowserFrame, PhoneFrame } from "./ui/Frames";
import InView from "./ui/InView";
import { Reveal, Stagger, StaggerItem } from "./ui/Reveal";
import SectionHeading, { Eyebrow } from "./ui/SectionHeading";
import { spotlightMove } from "./ui/spotlight";

function StatusChip({ project }: { project: Project }) {
  return (
    <span className="chip">
      <span className={cn("h-1.5 w-1.5 rounded-full", TONE_DOT[project.tone])} />
      {project.status}
    </span>
  );
}

/** Proyecto con captura: fila grande, texto de un lado y el sitio "vivo" del otro. */
function FeaturedRow({
  project,
  index,
  flip,
  onOpen,
  labels,
}: {
  project: Project;
  index: number;
  flip: boolean;
  onOpen: () => void;
  labels: { viewCase: string; viewLive: string };
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const floatY = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const cover = project.cover;

  return (
    <article
      ref={ref}
      className="group card relative grid items-center gap-10 overflow-hidden p-6 sm:p-9 lg:grid-cols-12 lg:gap-12 lg:p-12"
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-0 h-full w-2/3 bg-[radial-gradient(60%_70%_at_50%_40%,rgba(180,236,0,0.07),transparent_70%)]",
          flip ? "left-0" : "right-0",
        )}
      />

      <div className={cn("relative lg:col-span-5", flip && "lg:order-2")}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-xs text-ink-dim">{String(index + 1).padStart(2, "0")}</span>
          <span className="chip border-brand/25 bg-brand/[0.08] text-brand">{project.badge}</span>
          <StatusChip project={project} />
        </div>

        <h3 className="mt-6 text-[2.5rem] font-medium leading-none tracking-[-0.04em] text-ink sm:text-5xl">
          {project.name}
        </h3>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">{project.category}</p>
        <p className="mt-5 text-[17px] leading-relaxed text-ink-muted">{project.description}</p>

        <ul className="mt-6 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm leading-snug text-ink">
              <Check size={15} strokeWidth={2.5} className="mt-0.5 shrink-0 text-brand" aria-hidden />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <button type="button" onClick={onOpen} className="btn btn-sm btn-secondary">
            {labels.viewCase}
            <ArrowRight size={15} aria-hidden />
          </button>
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline-offset-4 hover:underline"
            >
              {labels.viewLive}
              <ArrowUpRight size={15} aria-hidden />
            </a>
          ) : null}
        </div>
      </div>

      {cover ? (
        <motion.div style={{ y: visualY }} className={cn("relative py-6 lg:col-span-7", flip && "lg:order-1")}>
          <BrowserFrame label={project.frameLabel} secure={Boolean(project.link)}>
            <div className="shot-frame relative aspect-[16/10] overflow-hidden bg-void">
              {cover.pan ? (
                <Image
                  src={cover.src}
                  alt={project.name}
                  width={cover.width}
                  height={cover.height}
                  sizes="(min-width: 1024px) 640px, 92vw"
                  className="shot-pan absolute left-0 top-0 h-auto w-full"
                />
              ) : (
                <Image
                  src={cover.src}
                  alt={project.name}
                  fill
                  sizes="(min-width: 1024px) 640px, 92vw"
                  className="object-cover object-left-top"
                />
              )}
            </div>
          </BrowserFrame>

          {project.mobile ? (
            <motion.div
              style={{ y: floatY }}
              className={cn(
                "absolute bottom-0 w-[24%] min-w-[5.5rem] max-w-[9.75rem]",
                flip ? "-right-2 sm:-right-5" : "-left-2 sm:-left-5",
              )}
            >
              <PhoneFrame compact>
                <Image
                  src={project.mobile}
                  alt=""
                  width={600}
                  height={1298}
                  sizes="160px"
                  className="h-auto w-full"
                />
              </PhoneFrame>
            </motion.div>
          ) : null}

          {project.secondary ? (
            <motion.div
              style={{ y: floatY }}
              className={cn(
                "absolute bottom-0 w-[38%] overflow-hidden rounded-xl border border-white/[0.14] shadow-[0_30px_60px_-25px_rgba(0,0,0,1)]",
                flip ? "-left-2 sm:-left-5" : "-right-2 sm:-right-5",
              )}
            >
              <Image
                src={project.secondary.src}
                alt=""
                width={project.secondary.width}
                height={project.secondary.height}
                sizes="260px"
                className="h-auto w-full"
              />
            </motion.div>
          ) : null}
        </motion.div>
      ) : null}
    </article>
  );
}

/** Proyecto sin captura (en desarrollo, etc.): tarjeta compacta que abre el detalle. */
function CompactCard({ project, onOpen, label }: { project: Project; onOpen: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerMove={spotlightMove}
      className="spotlight card group flex h-full w-full flex-col p-6 text-left transition-transform duration-300 ease-out hover:-translate-y-1 sm:p-7"
    >
      <span className="relative z-[1] flex w-full items-center justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-void text-brand">
          <project.icon size={20} strokeWidth={1.8} aria-hidden />
        </span>
        <StatusChip project={project} />
      </span>
      <span className="relative z-[1] mt-6 block text-2xl font-semibold tracking-[-0.03em] text-ink">{project.name}</span>
      <span className="relative z-[1] mt-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim">
        {project.category}
      </span>
      <span className="relative z-[1] mt-4 line-clamp-3 text-[15px] leading-relaxed text-ink-muted">
        {project.description}
      </span>
      <span className="relative z-[1] mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ink transition-colors group-hover:text-brand">
        {label}
        <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
      </span>
    </button>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<Project | null>(null);
  const p = t.projects;

  // Trabajo para clientes primero, después productos propios y por último demos.
  const all: Project[] = [
    ...t.nexusWebs.items.map((item, i) => ({ ...item, ...WEBS_META[i], badge: item.badge ?? t.nexusWebs.badge, kind: "web" as const })),
    ...t.products.items.map((item, i) => ({ ...item, ...PRODUCTS_META[i], badge: item.badge ?? t.products.badge, kind: "product" as const })),
    ...t.webDemos.items.map((item, i) => ({ ...item, ...DEMOS_META[i], badge: item.badge ?? t.webDemos.badge, kind: "demo" as const })),
  ];
  const featured = all.filter((project) => project.cover);
  const rest = all.filter((project) => !project.cover);

  return (
    <section id={SECTIONS.projects} className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading tag={p.tag} title={p.heading} subtitle={p.subtitle} />

        <div className="mt-14 space-y-5">
          {featured.map((project, i) => (
            <Reveal key={project.name} y={30}>
              <InView>
                <FeaturedRow
                  project={project}
                  index={i}
                  flip={i % 2 === 1}
                  onOpen={() => setSelected(project)}
                  labels={{ viewCase: p.viewCase, viewLive: p.viewLive }}
                />
              </InView>
            </Reveal>
          ))}
        </div>

        {rest.length > 0 ? (
          <>
            <Reveal className="mt-20 flex items-center gap-5">
              <Eyebrow className="shrink-0">{p.moreTitle}</Eyebrow>
              <span className="h-px flex-1 bg-white/[0.08]" />
            </Reveal>
            <Stagger className="mt-7 grid gap-4 md:grid-cols-3">
              {rest.map((project) => (
                <StaggerItem key={project.name}>
                  <CompactCard project={project} onOpen={() => setSelected(project)} label={p.viewDetail} />
                </StaggerItem>
              ))}
            </Stagger>
          </>
        ) : null}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
