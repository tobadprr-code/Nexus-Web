"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/** Botón flotante de WhatsApp: aparece recién cuando el hero quedó atrás. */
export default function WhatsAppFloat() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          key="whatsapp-float"
          href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.whatsapp.floatLabel}
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
          className="group fixed bottom-5 right-5 z-40 flex items-center sm:bottom-7 sm:right-7"
        >
          <span className="pointer-events-none mr-3 hidden translate-x-2 rounded-full border border-white/10 bg-surface-2/95 px-4 py-2 text-sm font-medium text-ink opacity-0 shadow-xl transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 md:block">
            {t.whatsapp.floatLabel}
          </span>
          <span className="relative grid h-14 w-14 place-items-center rounded-full bg-brand text-brand-ink shadow-glow transition-transform duration-300 ease-out group-hover:scale-105">
            <span aria-hidden className="fab-ring absolute inset-0 rounded-full bg-brand" />
            <FaWhatsapp size={27} className="relative" aria-hidden />
          </span>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
