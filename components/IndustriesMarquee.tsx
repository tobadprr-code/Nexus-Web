"use client";

import { Fragment, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import SlashMark from "./ui/SlashMark";

const BASE_SPEED = 1.6; // % del ancho de la pista por segundo

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

/**
 * Banda con los rubros con los que trabajamos. Se mueve sola y se acelera
 * (o cambia de sentido) según la velocidad con la que el visitante scrollea.
 */
export default function IndustriesMarquee() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "20% 0px" });
  const reduceMotion = useReducedMotion();

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const direction = useRef(1);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (!inView || reduceMotion) return;
    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;

    let moveBy = direction.current * BASE_SPEED * (Math.min(delta, 64) / 1000);
    moveBy += direction.current * moveBy * factor;
    baseX.set(baseX.get() - moveBy);
  });

  const words = t.industries;

  return (
    <div
      ref={ref}
      className="mask-edges-x relative overflow-hidden border-y border-white/[0.06] py-7 sm:py-9"
      aria-label={words.join(", ")}
      role="img"
    >
      <motion.div style={{ x }} className="flex w-max items-center whitespace-nowrap will-change-transform" aria-hidden>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {words.map((word, i) => (
              <Fragment key={`${copy}-${word}`}>
                <span
                  className={
                    i % 2 === 0
                      ? "px-6 text-[clamp(1.9rem,5vw,3.6rem)] font-medium tracking-[-0.035em] text-ink/85 sm:px-9"
                      : "px-6 font-serif text-[clamp(2.05rem,5.4vw,3.9rem)] italic tracking-[-0.02em] text-ink/40 sm:px-9"
                  }
                >
                  {word}
                </span>
                <SlashMark className="h-[clamp(0.8rem,1.6vw,1.2rem)] w-auto shrink-0 text-brand" />
              </Fragment>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
