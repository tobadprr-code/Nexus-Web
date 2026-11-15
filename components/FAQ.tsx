"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/cn";
import { SECTIONS, buildWhatsAppUrl } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal, Stagger, StaggerItem } from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function FAQ() {
  const { t } = useLanguage();
  const f = t.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id={SECTIONS.faq} className="relative py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeading tag={f.tag} title={f.heading} subtitle={f.subtitle} />
          <Reveal delay={0.2} className="mt-8">
            <a
              href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <FaWhatsapp size={18} className="text-brand" aria-hidden />
              {f.cta}
            </a>
          </Reveal>
        </div>

        <Stagger className="lg:col-span-7" gap={0.06}>
          {f.items.map((item, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            return (
              <StaggerItem key={item.q} className="border-b border-white/[0.08] first:border-t">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span
                      className={cn(
                        "text-lg font-medium tracking-[-0.015em] transition-colors duration-200 sm:text-xl",
                        isOpen ? "text-ink" : "text-ink-muted group-hover:text-ink",
                      )}
                    >
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ease-out",
                        isOpen
                          ? "rotate-45 border-brand bg-brand text-brand-ink"
                          : "border-white/[0.12] text-ink-muted group-hover:border-brand/60 group-hover:text-brand",
                      )}
                    >
                      <Plus size={16} aria-hidden />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-10 text-[16px] leading-relaxed text-ink-muted">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
