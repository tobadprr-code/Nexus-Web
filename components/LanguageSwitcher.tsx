"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LANGS } from "@/lib/i18n/translations";

/** Selector de idioma de un solo toque (ES / EN / PT) con pastilla deslizante. */
export default function LanguageSwitcher({
  className,
  layoutId = "lang-pill",
  size = "sm",
}: {
  className?: string;
  /** Tiene que ser distinto en cada instancia que esté montada a la vez. */
  layoutId?: string;
  size?: "sm" | "lg";
}) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn("inline-flex rounded-full border border-white/10 bg-white/[0.03] p-0.5", className)}
    >
      {LANGS.map((l) => {
        const active = lang === l.code;
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            lang={l.htmlLang}
            className={cn(
              "relative rounded-full font-mono font-medium transition-colors duration-200",
              size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-4 py-2 text-sm",
              active ? "text-ink" : "text-ink-dim hover:text-ink-muted",
            )}
          >
            {active ? (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-white/[0.12]"
                transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
              />
            ) : null}
            <span className="relative">{l.label}</span>
          </button>
        );
      })}
    </div>
  );
}
