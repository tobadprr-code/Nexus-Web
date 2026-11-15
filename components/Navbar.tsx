"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/cn";
import { SECTIONS, buildWhatsAppUrl } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [hovered, setHovered] = useState<string | null>(null);

  const links = [
    { id: SECTIONS.services, label: t.nav.services },
    { id: SECTIONS.projects, label: t.nav.projects },
    { id: SECTIONS.process, label: t.nav.process },
    { id: SECTIONS.about, label: t.nav.about },
    { id: SECTIONS.faq, label: t.nav.faq },
  ];
  const whatsappUrl = buildWhatsAppUrl(t.whatsapp.defaultMessage);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Resalta en el menú la sección que está cruzando el centro de la pantalla.
  useEffect(() => {
    const ids = [SECTIONS.top, SECTIONS.services, SECTIONS.projects, SECTIONS.process, SECTIONS.about, SECTIONS.faq, SECTIONS.contact];
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Con el menú móvil abierto: bloquea el scroll del fondo y cierra con Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.nav.skip}
      </a>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={cn(
            "mx-auto flex h-14 max-w-[72rem] items-center justify-between gap-3 rounded-full border pl-5 pr-2 transition-[background-color,border-color,box-shadow] duration-300",
            scrolled
              ? "border-white/10 bg-void/75 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <a href={`#${SECTIONS.top}`} className="flex shrink-0 items-center" aria-label="NEXUS Dev">
            <Image
              src="/logo-full-dark.png"
              alt="NEXUS Dev"
              width={934}
              height={191}
              className="h-[22px] w-auto"
              priority
            />
          </a>

          <nav className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)} aria-label="Principal">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onMouseEnter={() => setHovered(link.id)}
                  onFocus={() => setHovered(link.id)}
                  onBlur={() => setHovered(null)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                    isActive ? "text-ink" : "text-ink-muted hover:text-ink",
                  )}
                >
                  {hovered === link.id ? (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 rounded-full bg-white/[0.07]"
                      transition={{ type: "spring", duration: 0.4, bounce: 0.12 }}
                    />
                  ) : null}
                  <span className="relative">{link.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute bottom-[5px] left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-brand"
                      transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher className="hidden sm:inline-flex" layoutId="lang-pill-nav" />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-primary !shadow-none"
            >
              <FaWhatsapp size={16} aria-hidden />
              {t.nav.cta}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-ink transition-colors hover:bg-white/[0.08] lg:hidden"
            >
              <Menu size={18} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.openMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-void/[0.97] backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-[4.75rem] shrink-0 items-center justify-between px-6">
              <Image src="/logo-full-dark.png" alt="NEXUS Dev" width={934} height={191} className="h-[22px] w-auto" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.nav.closeMenu}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-ink"
              >
                <X size={18} aria-hidden />
              </button>
            </div>

            <nav className="flex flex-col px-6 pt-4" aria-label="Principal">
              {[...links, { id: SECTIONS.contact, label: t.nav.contact }].map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 + i * 0.045, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "flex items-center justify-between border-b border-white/[0.07] py-4 text-[1.7rem] font-medium tracking-[-0.03em]",
                    active === link.id ? "text-brand" : "text-ink",
                  )}
                >
                  {link.label}
                  <ArrowUpRight size={20} className="text-ink-dim" aria-hidden />
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-auto flex flex-col gap-5 px-6 pb-8 pt-8"
            >
              <LanguageSwitcher layoutId="lang-pill-menu" size="lg" className="self-start" />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn btn-primary w-full"
              >
                <FaWhatsapp size={18} aria-hidden />
                {t.hero.ctaPrimary}
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
