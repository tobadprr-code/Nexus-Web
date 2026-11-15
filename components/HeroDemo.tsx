"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  ArrowUpRight,
  BadgeCheck,
  BellRing,
  CalendarCheck,
  CheckCheck,
  Droplets,
  LayoutDashboard,
  Phone,
  SendHorizontal,
  Video,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { buildWhatsAppUrl } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { PhoneFrame } from "./ui/Frames";

type Msg = { id: number; from: "client" | "bot"; text: string; time: string };

const EVENT_ICONS = [CalendarCheck, BellRing, LayoutDashboard];

// Dónde flota cada tarjeta de "lo que pasó en el sistema" respecto del teléfono.
const EVENT_POSITIONS = [
  "right-[-8.5rem] top-[5.5rem] lg:right-[-4.5rem] xl:right-[-8.5rem]",
  "left-[-9rem] top-[14.5rem] lg:left-[-6rem] xl:left-[-9rem]",
  "right-[-7.5rem] bottom-[6.5rem] lg:right-[-3.5rem] xl:right-[-7.5rem]",
];

function now() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
}

/**
 * Teléfono con un chat de WhatsApp que se reproduce solo (un cliente pide un
 * turno y el bot lo resuelve). Si el visitante escribe o toca una sugerencia,
 * pasa a modo interactivo y el bot le responde a él.
 */
export default function HeroDemo() {
  const { t } = useLanguage();
  const d = t.demo;

  const [mode, setMode] = useState<"auto" | "live">("auto");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [input, setInput] = useState("");
  const [eventsShown, setEventsShown] = useState(0);
  const [interacted, setInteracted] = useState(false);

  const idRef = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const replyTimer = useRef<number | null>(null);
  const inView = useInView(rootRef, { margin: "0px 0px -10% 0px" });

  const makeMsg = useCallback(
    (from: Msg["from"], text: string): Msg => ({ id: ++idRef.current, from, text, time: now() }),
    [],
  );

  // Al cambiar de idioma, el demo vuelve a empezar en el idioma nuevo.
  useEffect(() => {
    setMode("auto");
    setInteracted(false);
    setInput("");
  }, [d]);

  // Reproducción automática del guion mientras el teléfono está en pantalla.
  useEffect(() => {
    if (mode !== "auto" || !inView) return;

    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    (async () => {
      while (!cancelled) {
        setMessages([]);
        setEventsShown(0);
        setTyping(false);
        setDraft("");
        await wait(650);

        for (const line of d.script) {
          if (cancelled) return;
          if (line.from === "client") {
            // El mensaje del cliente se "tipea" en el campo de texto antes de enviarse.
            const chars = Array.from(line.text);
            for (let k = 1; k <= chars.length; k++) {
              if (cancelled) return;
              setDraft(chars.slice(0, k).join(""));
              await wait(36);
            }
            await wait(380);
            setDraft("");
            setMessages((prev) => [...prev, makeMsg("client", line.text)]);
            await wait(520);
          } else {
            setTyping(true);
            await wait(1250);
            if (cancelled) return;
            setTyping(false);
            setMessages((prev) => [...prev, makeMsg("bot", line.text)]);
            await wait(950);
          }
        }

        for (let e = 1; e <= d.events.length; e++) {
          if (cancelled) return;
          setEventsShown(e);
          await wait(850);
        }
        await wait(4600);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [mode, inView, d, makeMsg]);

  useEffect(() => {
    return () => {
      if (replyTimer.current) window.clearTimeout(replyTimer.current);
    };
  }, []);

  // El scroll se hace sobre el contenedor del chat (nunca sobre la página).
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, eventsShown]);

  const enterLive = () => {
    if (mode === "live") return;
    setMode("live");
    setDraft("");
    setTyping(false);
    setEventsShown(0);
    setMessages([makeMsg("bot", d.intro)]);
  };

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || (mode === "live" && typing)) return;

    const base = mode === "live" ? null : [makeMsg("bot", d.intro)];
    setMode("live");
    setDraft("");
    setInput("");
    setEventsShown(0);
    setMessages((prev) => [...(base ?? prev), makeMsg("client", text)]);
    setTyping(true);

    const found = d.chatReplies.find((r) => r.match.test(text));
    if (replyTimer.current) window.clearTimeout(replyTimer.current);
    replyTimer.current = window.setTimeout(
      () => {
        setTyping(false);
        setMessages((prev) => [...prev, makeMsg("bot", found ? found.reply : d.chatDefault)]);
        setInteracted(true);
      },
      900 + Math.random() * 500,
    );
  };

  const fieldValue = mode === "auto" ? draft : input;

  return (
    <div ref={rootRef} data-inview={inView ? "true" : "false"} className="relative mx-auto w-fit">
      {/* Resplandor y anillos detrás del teléfono */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[46%] -z-10 h-0 w-0">
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(180,236,0,0.2),transparent)]" />
        <span className="ring h-[22rem] w-[22rem]" style={{ "--o": 0.55 } as React.CSSProperties} />
        <span className="ring h-[30rem] w-[30rem]" style={{ "--o": 0.32, "--d": "700ms" } as React.CSSProperties} />
        <span className="ring h-[38rem] w-[38rem]" style={{ "--o": 0.16, "--d": "1400ms" } as React.CSSProperties} />
      </div>

      {/* Tarjetas flotantes: lo que el sistema hizo solo */}
      <div className="hidden sm:block">
        <AnimatePresence>
          {d.events.slice(0, eventsShown).map((ev, i) => {
            const Icon = EVENT_ICONS[i % EVENT_ICONS.length];
            return (
              <motion.div
                key={`${ev.title}-${i}`}
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                transition={{ type: "spring", duration: 0.55, bounce: 0.3 }}
                className={cn("absolute z-20", EVENT_POSITIONS[i % EVENT_POSITIONS.length])}
              >
                <div
                  className="float-y flex items-center gap-2.5 rounded-2xl border border-white/10 bg-surface-2/90 py-2.5 pl-2.5 pr-4 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md"
                  style={{ "--d": `${i * 600}ms` } as React.CSSProperties}
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                    <Icon size={16} aria-hidden />
                  </span>
                  <span className="leading-tight">
                    <span className="block whitespace-nowrap text-[12.5px] font-semibold text-ink">{ev.title}</span>
                    <span className="block whitespace-nowrap text-[11px] text-ink-dim">{ev.detail}</span>
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <PhoneFrame className="border-beam w-[292px] sm:w-[310px]" screenClassName="bg-wa-bg">
        {/* Cabecera del chat */}
        <div className="flex items-center gap-2.5 bg-wa-header px-3.5 pb-2.5 pt-8">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
            <Droplets size={17} aria-hidden />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="flex items-center gap-1 truncate text-[13.5px] font-semibold text-white">
              <span className="truncate">{d.business}</span>
              <BadgeCheck size={13} className="shrink-0 text-wa-green" aria-hidden />
            </p>
            <p className="truncate text-[11px] text-white/55">
              <span className="text-wa-green">{d.online}</span> · {d.botLabel}
            </p>
          </div>
          <Video size={17} className="shrink-0 text-white/45" aria-hidden />
          <Phone size={15} className="shrink-0 text-white/45" aria-hidden />
        </div>

        {/* Mensajes */}
        <div
          ref={scrollRef}
          aria-live="polite"
          className="no-scrollbar bg-dots flex h-[318px] flex-col gap-1.5 overflow-y-auto px-3 py-3"
        >
          <div className="mt-auto" />
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
                className={cn("flex", m.from === "client" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[84%] rounded-xl px-2.5 pb-1 pt-1.5 text-[12.8px] leading-snug text-white/95 shadow-sm",
                    m.from === "client" ? "rounded-tr-[4px] bg-wa-out" : "rounded-tl-[4px] bg-wa-in",
                  )}
                >
                  {m.text}
                  <span className="ml-2 inline-flex translate-y-[3px] items-center gap-0.5 whitespace-nowrap text-[9.5px] text-white/50">
                    {m.time}
                    {m.from === "client" ? <CheckCheck size={12} className="text-[#53bdeb]" aria-hidden /> : null}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {typing ? (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
              <div className="flex items-center gap-1 rounded-xl rounded-tl-[4px] bg-wa-in px-3 py-2.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="typing-dot h-1.5 w-1.5 rounded-full bg-white/70"
                    style={{ animationDelay: `${i * 0.16}s` }}
                  />
                ))}
              </div>
            </motion.div>
          ) : null}

          {mode === "auto" && eventsShown > 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mx-auto mt-1 flex items-center gap-1.5 rounded-lg bg-[#182229] px-2.5 py-1 text-[10.5px] text-white/60"
            >
              <CalendarCheck size={11} className="text-wa-green" aria-hidden />
              {d.systemNote}
            </motion.div>
          ) : null}
        </div>

        {/* Respuestas rápidas */}
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto bg-wa-bg px-2.5 pt-1.5">
          {d.suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              className="shrink-0 rounded-full border border-wa-green/35 bg-wa-green/[0.08] px-3 py-1.5 text-[11.5px] font-medium text-wa-green transition-colors hover:bg-wa-green/20"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Campo de texto */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 bg-wa-bg px-2.5 pb-3.5 pt-2"
        >
          <input
            value={fieldValue}
            onChange={(e) => setInput(e.target.value)}
            onFocus={enterLive}
            placeholder={d.placeholder}
            aria-label={d.placeholder}
            maxLength={80}
            autoComplete="off"
            enterKeyHint="send"
            className="h-10 min-w-0 flex-1 rounded-full bg-wa-in px-4 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-wa-green/50"
          />
          <button
            type="submit"
            aria-label={d.send}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-wa-green text-wa-bg transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <SendHorizontal size={17} aria-hidden />
          </button>
        </form>
      </PhoneFrame>

      {/* Pie del demo */}
      <div className="mt-5 flex min-h-[3.25rem] flex-col items-center gap-2 text-center">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">
          <span className="live-dot" aria-hidden />
          {d.hint}
        </p>
        <AnimatePresence>
          {interacted ? (
            <motion.a
              key="demo-cta"
              href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group inline-flex items-center gap-1 text-sm font-semibold text-brand underline-offset-4 hover:underline"
            >
              {d.cta}
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </motion.a>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
