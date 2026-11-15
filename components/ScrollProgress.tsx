"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Barra fina arriba de todo que marca cuánto de la página se recorrió. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-gradient-to-r from-brand-dim via-brand to-brand-light"
    />
  );
}
