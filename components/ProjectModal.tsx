"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/cn";
import { buildWhatsAppUrl } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { TONE_DOT, type Project } from "@/lib/projects";
import WhatsAppDemo from "./WhatsAppDemo";

function Gallery({ images, name }: { images: string[]; name: string }) {
  const { t } = useLanguage();
  const m = t.projectModal;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [images]);

  if (images.length === 0) return null;

  const go = (step: number) => setIndex((i) => (i + step + images.length) % images.length);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-void">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={images[index]}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={images[index]}
            alt={m.screenshot(name, index + 1)}
            fill
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-cover object-left-top"
          />
        </motion.div>
      </AnimatePresence>

      {images.length > 1 ? (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={m.prev}
            className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-void/75 text-ink backdrop-blur transition-colors hover:bg-brand hover:text-brand-ink"
          >
            <ChevronLeft size={18} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={m.next}
            className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-void/75 text-ink backdrop-blur transition-colors hover:bg-brand hover:text-brand-ink"
          >
            <ChevronRight size={18} aria-hidden />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-void/60 px-2 py-1.5 backdrop-blur">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={m.screenshot(name, i + 1)}
                aria-current={i === index}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index ? "w-5 bg-brand" : "w-1.5 bg-white/40 hover:bg-white/70",
                )}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

/** Detalle de un proyecto: capturas, qué incluye, demo de WhatsApp y cómo se construyó. */
export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { t } = useLanguage();
  const m = t.projectModal;
  const [showProcess, setShowProcess] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const isOpen = project !== null;

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    setShowProcess(false);
  }, [project]);

  // Mientras está abierto: sin scroll de fondo, Escape cierra y el foco vuelve a donde estaba.
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    root.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-[28px] border border-white/10 bg-surface shadow-[0_40px_120px_-20px_rgba(0,0,0,1)] sm:rounded-[28px]"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={m.close}
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-void/80 text-ink backdrop-blur transition-colors hover:border-brand/60 hover:text-brand"
            >
              <X size={17} aria-hidden />
            </button>

            <Gallery images={project.gallery} name={project.name} />

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-4 pr-12">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-void text-brand">
                  <project.icon size={22} strokeWidth={1.8} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim">{project.category}</p>
                  <h3 id="project-modal-title" className="text-[1.7rem] font-semibold leading-tight tracking-[-0.03em] text-ink">
                    {project.name}
                  </h3>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="chip border-brand/25 bg-brand/[0.08] text-brand">{project.badge}</span>
                <span className="chip">
                  <span className={cn("h-1.5 w-1.5 rounded-full", TONE_DOT[project.tone])} />
                  {project.status}
                </span>
              </div>

              <p className="mt-5 text-[16px] leading-relaxed text-ink-muted">{project.longDescription}</p>

              <p className="mb-3 mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">{m.includes}</p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-void px-3.5 py-2.5 text-sm text-ink"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>

              {project.whatsappDemo && project.whatsappDemo.length > 0 ? (
                <div className="mt-6">
                  <WhatsAppDemo messages={project.whatsappDemo} />
                </div>
              ) : null}

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShowProcess((v) => !v)}
                  aria-expanded={showProcess}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-void px-4 py-3 text-left transition-colors hover:border-brand/40"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">{m.howWeBuilt}</span>
                  <ChevronDown
                    size={16}
                    className={cn("text-ink-dim transition-transform duration-300", showProcess && "rotate-180")}
                    aria-hidden
                  />
                </button>
                <AnimatePresence initial={false}>
                  {showProcess ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <ol className="space-y-3.5 px-1 pt-5">
                        {project.process.map((step, i) => (
                          <li key={step} className="flex gap-3.5">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/15 font-mono text-[11px] font-medium text-brand">
                              {i + 1}
                            </span>
                            <span className="text-[15px] leading-relaxed text-ink-muted">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(m.whatsappMessage(project.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <FaWhatsapp size={18} aria-hidden />
                  {m.wantOne}
                </a>
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    {m.viewLive}
                    <ExternalLink size={15} aria-hidden />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
