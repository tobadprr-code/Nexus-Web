"use client";

import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { EMAIL, GITHUB_URL, LOCATION, SECTIONS, WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Footer() {
  const { t } = useLanguage();
  const f = t.footer;
  const whatsappUrl = buildWhatsAppUrl(t.whatsapp.defaultMessage);

  const links = [
    { label: t.nav.services, href: `#${SECTIONS.services}` },
    { label: t.nav.projects, href: `#${SECTIONS.projects}` },
    { label: t.nav.process, href: `#${SECTIONS.process}` },
    { label: t.nav.about, href: `#${SECTIONS.about}` },
    { label: t.nav.faq, href: `#${SECTIONS.faq}` },
    { label: t.nav.contact, href: `#${SECTIONS.contact}` },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] pt-16">
      <div className="container-x">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image src="/logo-full-dark.png" alt="NEXUS Dev" width={934} height={191} className="h-6 w-auto" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink-muted">{f.tagline}</p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink-muted transition-colors duration-200 hover:border-brand/60 hover:text-brand"
              >
                <FaWhatsapp size={17} aria-hidden />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink-muted transition-colors duration-200 hover:border-brand/60 hover:text-brand"
              >
                <FaGithub size={17} aria-hidden />
              </a>
              <LanguageSwitcher layoutId="lang-pill-footer" className="ml-1" />
            </div>
          </div>

          <nav aria-label={f.navTitle}>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">{f.navTitle}</p>
            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[15px] text-ink-muted transition-colors duration-200 hover:text-brand">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">{f.contactTitle}</p>
            <ul className="mt-5 space-y-3 text-[15px] text-ink-muted">
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-brand">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="break-all transition-colors duration-200 hover:text-brand">
                  {EMAIL}
                </a>
              </li>
              <li>{LOCATION}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] py-7 sm:flex-row sm:items-center">
          <p className="text-[13px] text-ink-dim">
            © {new Date().getFullYear()} NEXUS Dev. {f.rights}
          </p>
          <p className="text-[13px] text-ink-dim">{f.madeBy}</p>
          <a
            href={`#${SECTIONS.top}`}
            className="group inline-flex items-center gap-2 text-[13px] font-medium text-ink-muted transition-colors duration-200 hover:text-brand"
          >
            {f.backToTop}
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 transition-colors duration-200 group-hover:border-brand/60">
              <ArrowUp size={14} aria-hidden />
            </span>
          </a>
        </div>
      </div>

      {/* Logo gigante de cierre, apenas visible */}
      <div aria-hidden className="mask-fade-b pointer-events-none select-none px-4 pb-2 pt-4 opacity-[0.09]">
        <Image
          src="/logo-full-dark.png"
          alt=""
          width={934}
          height={191}
          sizes="100vw"
          className="mx-auto h-auto w-full max-w-[82rem]"
        />
      </div>
    </footer>
  );
}
