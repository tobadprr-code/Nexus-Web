"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { EMAIL, SECTIONS, WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal } from "./ui/Reveal";
import { Eyebrow } from "./ui/SectionHeading";

/** Palabra que rota dentro del título ("gimnasio", "kiosco", …). */
function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    setI(0);
    const id = window.setInterval(() => setI((v) => (v + 1) % words.length), 2300);
    return () => window.clearInterval(id);
  }, [words]);

  const current = words[i] ?? words[0];

  return (
    <span className="relative inline-flex overflow-hidden pb-[0.12em] align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.em
          key={current}
          initial={{ y: "70%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="accent inline-block whitespace-nowrap"
        >
          {current}
        </motion.em>
      </AnimatePresence>
    </span>
  );
}

type Status = "idle" | "loading" | "sent" | "error";

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;

  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const renderedAt = useRef(0);

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  const readForm = () => {
    const data = new FormData(formRef.current ?? undefined);
    return {
      name: String(data.get("name") ?? "").trim(),
      business: String(data.get("business") ?? "").trim(),
      contact: String(data.get("contact") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      company_website: String(data.get("company_website") ?? ""),
    };
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...readForm(), formRenderedAt: renderedAt.current }),
      });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      setStatus("sent");
      formRef.current?.reset();
    } catch {
      setStatus("error");
    }
  };

  // Plan B sin backend: abre WhatsApp con lo que la persona ya escribió en el formulario.
  // Para este camino alcanza con el mensaje (el contacto ya es su propio WhatsApp).
  const sendViaWhatsApp = () => {
    const { name, business, message } = readForm();
    if (!message) {
      const field = formRef.current?.elements.namedItem("message");
      if (field instanceof HTMLTextAreaElement) field.reportValidity();
      return;
    }
    window.open(buildWhatsAppUrl(c.whatsappFormMessage({ name, business, message })), "_blank", "noopener,noreferrer");
  };

  return (
    <section id={SECTIONS.contact} className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grain relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-surface px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="bg-grid mask-radial-top absolute inset-0 opacity-70" />
            <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_50%_0%,rgba(180,236,0,0.14),transparent_70%)]" />
          </div>

          <div className="relative z-[1]">
            <Reveal className="mx-auto max-w-4xl text-center">
              <Eyebrow>{c.tag}</Eyebrow>
              <h2 className="mt-6 text-[2.35rem] font-medium leading-[1.05] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.25rem]">
                {c.headingPrefix} <RotatingWord words={c.businessWords} />
                {c.headingSuffix ? ` ${c.headingSuffix}` : null}
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">{c.subtitle}</p>
            </Reveal>

            <div className="mt-14 grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
              {/* Contacto directo */}
              <Reveal className="flex flex-col gap-4">
                <a
                  href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center gap-5 overflow-hidden rounded-3xl bg-brand p-6 text-brand-ink transition-transform duration-300 ease-out hover:-translate-y-1"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-ink/10">
                    <FaWhatsapp size={28} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] opacity-70">
                      {c.whatsappLabel} · {c.whatsappHint}
                    </span>
                    <span className="mt-1 block text-[1.35rem] font-semibold tracking-[-0.02em]">{WHATSAPP_DISPLAY}</span>
                  </span>
                  <ArrowUpRight
                    size={22}
                    className="shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1"
                    aria-hidden
                  />
                </a>

                <a
                  href={`mailto:${EMAIL}`}
                  className="group flex items-center gap-5 rounded-3xl border border-white/[0.08] bg-void/60 p-6 transition-colors duration-200 hover:border-brand/40"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-surface-2 text-brand">
                    <Mail size={24} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim">{c.emailLabel}</span>
                    <span className="mt-1 block truncate text-lg font-medium text-ink">{EMAIL}</span>
                  </span>
                </a>

                <div className="rounded-3xl border border-white/[0.08] bg-void/60 p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">{c.stepsTitle}</p>
                  <ol className="mt-5 space-y-4">
                    {c.steps.map((step, i) => (
                      <li key={step} className="flex items-center gap-3.5 text-[15px] text-ink">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand/15 font-mono text-[11px] font-medium text-brand">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>

              {/* Formulario */}
              <Reveal delay={0.1}>
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="h-full rounded-3xl border border-white/[0.08] bg-void/60 p-6 sm:p-8"
                >
                  {status === "sent" ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="relative flex h-full min-h-[22rem] flex-col items-center justify-center gap-4 text-center"
                    >
                      {Array.from({ length: 12 }).map((_, i) => {
                        const angle = (i / 12) * Math.PI * 2;
                        const dist = 70 + (i % 3) * 18;
                        return (
                          <motion.span
                            key={i}
                            aria-hidden
                            initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                            animate={{ opacity: 0, x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, scale: 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="pointer-events-none absolute h-1.5 w-1.5 rounded-full"
                            style={{ background: i % 2 ? "#b4ec00" : "#f3f5f0" }}
                          />
                        );
                      })}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 14 }}
                      >
                        <CheckCircle2 size={48} className="text-brand" aria-hidden />
                      </motion.div>
                      <p className="text-2xl font-semibold tracking-[-0.02em] text-ink">{c.successTitle}</p>
                      <p className="max-w-xs text-ink-muted">{c.successText}</p>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <p className="text-xl font-semibold tracking-[-0.02em] text-ink">{c.formTitle}</p>

                      {/* Honeypot: campo oculto que solo completan los bots */}
                      <input
                        type="text"
                        name="company_website"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="absolute -left-[9999px] h-0 w-0 opacity-0"
                      />

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-ink-muted">
                            {c.formName}
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            minLength={2}
                            autoComplete="name"
                            placeholder={c.formNamePlaceholder}
                            className="field"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-business" className="mb-2 block text-sm font-medium text-ink-muted">
                            {c.formBusiness}
                          </label>
                          <input
                            id="contact-business"
                            name="business"
                            type="text"
                            autoComplete="organization"
                            placeholder={c.formBusinessPlaceholder}
                            className="field"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-contact" className="mb-2 block text-sm font-medium text-ink-muted">
                          {c.formContact}
                        </label>
                        <input
                          id="contact-contact"
                          name="contact"
                          type="text"
                          required
                          placeholder={c.formContactPlaceholder}
                          className="field"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-ink-muted">
                          {c.formMessage}
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          required
                          minLength={5}
                          rows={4}
                          placeholder={c.formMessagePlaceholder}
                          className="field resize-none"
                        />
                      </div>

                      {status === "error" ? (
                        <div
                          role="alert"
                          className="flex items-start gap-2.5 rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
                        >
                          <AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden />
                          <span>{c.errorText}</span>
                        </div>
                      ) : null}

                      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                        <button type="submit" disabled={status === "loading"} className="btn btn-primary flex-1 disabled:opacity-60">
                          {status === "loading" ? c.formSending : c.formSubmit}
                          {status === "loading" ? null : <Send size={16} aria-hidden />}
                        </button>
                        <button type="button" onClick={sendViaWhatsApp} className="btn btn-secondary flex-1">
                          <FaWhatsapp size={18} className="text-brand" aria-hidden />
                          {c.formWhatsapp}
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
