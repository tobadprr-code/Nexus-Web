"use client";

import { useRef, type CSSProperties } from "react";
import { ArrowDown, Check } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SECTIONS, buildWhatsAppUrl } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import HeroDemo from "./HeroDemo";
import Magnetic from "./ui/Magnetic";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Una línea del título: cada palabra entra con un pequeño desfase. */
function TitleLine({ text, start }: { text: string; start: number }) {
  return (
    <span className="block">
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`}>
          {i > 0 ? " " : null}
          <span className="rise inline-block" style={delay(start + i * 70)}>
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { t, lang } = useLanguage();
  const h = t.hero;
  const sectionRef = useRef<HTMLElement>(null);

  // El brillo de fondo sigue al mouse (solo escritorio, vía variables CSS).
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", `${e.clientX - r.left}px`);
    el.style.setProperty("--py", `${e.clientY - r.top}px`);
  };

  return (
    <section
      id={SECTIONS.top}
      ref={sectionRef}
      onPointerMove={onPointerMove}
      className="relative isolate overflow-hidden pb-14 pt-28 sm:pt-36 lg:pb-20 lg:pt-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial-top absolute inset-0" />
        <div className="aurora absolute inset-0" />
        <div className="light-rays absolute inset-0" />
        <div className="pointer-glow absolute inset-0 hidden lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />
      </div>

      <div className="container-x grid items-center gap-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-6">
        <div>
          <div
            className="rise inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-3 pr-4 text-[13px] font-medium backdrop-blur"
            style={delay(0)}
          >
            <span className="live-dot" aria-hidden />
            <span className="shimmer-text">{h.badge}</span>
          </div>

          {/* key={lang}: al cambiar de idioma el título vuelve a animarse */}
          <h1
            key={lang}
            className="mt-7 text-[clamp(2.75rem,12.5vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink sm:text-[4.75rem] lg:text-[5rem] xl:text-[5.6rem]"
          >
            <TitleLine text={h.titlePre} start={90} />
            <span className="block">
              <span className="rise relative inline-block" style={delay(260)}>
                <em className="accent">{h.titleHighlight}</em>
                <svg
                  aria-hidden
                  viewBox="0 0 300 18"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.06em] left-0 h-[0.2em] w-full overflow-visible"
                >
                  <path
                    d="M4 12 C 60 3, 150 2, 296 9"
                    pathLength={100}
                    fill="none"
                    stroke="#b4ec00"
                    strokeWidth="3"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className="draw-line"
                    style={delay(950)}
                  />
                </svg>
              </span>
            </span>
            <TitleLine text={h.titlePost} start={380} />
          </h1>

          <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl" style={delay(520)}>
            {h.subtitle}
          </p>

          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={delay(640)}>
            <Magnetic className="w-full sm:w-auto">
              <a
                href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full sm:w-auto"
              >
                <FaWhatsapp size={19} aria-hidden />
                {h.ctaPrimary}
              </a>
            </Magnetic>
            <a href={`#${SECTIONS.projects}`} className="btn btn-secondary group w-full sm:w-auto">
              {h.ctaSecondary}
              <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden />
            </a>
          </div>

          <ul className="rise mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-ink-muted" style={delay(760)}>
            {h.trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-brand/15 text-brand">
                  <Check size={11} strokeWidth={3} aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rise" style={delay(420)}>
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}
