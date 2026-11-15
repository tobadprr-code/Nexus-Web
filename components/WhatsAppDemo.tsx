"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { ChatLine } from "@/lib/i18n/types";

const TYPING_MS = 950;
const READ_DELAY_MS = 550;
const PAUSE_BETWEEN_LOOPS_MS = 2400;

/** Conversación de ejemplo que se reproduce en loop dentro del detalle de un proyecto. */
export default function WhatsAppDemo({ messages }: { messages: ChatLine[] }) {
  const { t } = useLanguage();
  const [visibleCount, setVisibleCount] = useState(0);
  const [typingFrom, setTypingFrom] = useState<ChatLine["from"] | null>(null);

  // Reinicia la secuencia cada vez que cambian los mensajes (otro proyecto u otro idioma).
  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    function playFrom(index: number) {
      if (cancelled) return;
      if (index >= messages.length) {
        later(() => {
          if (cancelled) return;
          setVisibleCount(0);
          setTypingFrom(null);
          playFrom(0);
        }, PAUSE_BETWEEN_LOOPS_MS);
        return;
      }
      setTypingFrom(messages[index].from);
      later(() => {
        if (cancelled) return;
        setTypingFrom(null);
        setVisibleCount(index + 1);
        later(() => playFrom(index + 1), READ_DELAY_MS);
      }, TYPING_MS);
    }

    setVisibleCount(0);
    setTypingFrom(null);
    playFrom(0);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [messages]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-wa-bg">
      <div className="flex items-center gap-2.5 bg-wa-header px-4 py-2.5">
        <span className="live-dot" aria-hidden />
        <span className="text-[12px] font-medium text-white/80">
          {t.projectModal.whatsappDemoLabel} · <span className="text-wa-green">{t.projectModal.whatsappDemoOnline}</span>
        </span>
      </div>

      <div className="bg-dots flex min-h-[188px] flex-col justify-end gap-1.5 p-3.5">
        <AnimatePresence initial={false}>
          {messages.slice(0, visibleCount).map((m, i) => (
            <motion.div
              key={`${i}-${m.text}`}
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
              className={cn("flex", m.from === "client" ? "justify-end" : "justify-start")}
            >
              <div
                className={cn(
                  "flex max-w-[84%] items-end gap-1.5 rounded-xl px-3 py-2 text-[13px] leading-snug text-white/95",
                  m.from === "client" ? "rounded-tr-[4px] bg-wa-out" : "rounded-tl-[4px] bg-wa-in",
                )}
              >
                <span>{m.text}</span>
                {m.from === "client" ? <CheckCheck size={13} className="mb-px shrink-0 text-[#53bdeb]" aria-hidden /> : null}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {typingFrom ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn("flex", typingFrom === "client" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "flex items-center gap-1 rounded-xl px-3 py-2.5",
                typingFrom === "client" ? "rounded-tr-[4px] bg-wa-out/70" : "rounded-tl-[4px] bg-wa-in",
              )}
            >
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="typing-dot h-1.5 w-1.5 rounded-full bg-white/70"
                  style={{ animationDelay: `${d * 0.16}s` }}
                />
              ))}
            </div>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
