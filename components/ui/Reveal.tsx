"use client";

import { Fragment } from "react";
import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Aparece al entrar en pantalla: sube unos píxeles y gana nitidez. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  blur = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, ...(blur ? { filter: "blur(8px)" } : {}) }}
      whileInView={{ opacity: 1, y: 0, ...(blur ? { filter: "blur(0px)" } : {}) }}
      viewport={VIEWPORT}
      transition={{ duration: 0.75, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const staggerContainer = (gap: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Contenedor que hace aparecer a sus <StaggerItem> uno detrás del otro. */
export function Stagger({
  children,
  className,
  gap = 0.08,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
}) {
  return (
    <motion.div
      variants={staggerContainer(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Títulos que se revelan palabra por palabra                          */
/* ------------------------------------------------------------------ */

type Piece = { text: string; accent: boolean };
type Group = { pieces: Piece[]; space: boolean };

/**
 * Convierte "Hola *mundo lindo*, chau" en grupos de palabras.
 * Lo que va entre *asteriscos* queda marcado como destacado, y la puntuación
 * pegada a una palabra viaja con ella (así nunca queda una coma sola en otra línea).
 */
export function tokenize(text: string): Group[] {
  const groups: Group[] = [];
  let pendingSpace = false;

  text.split(/\*([^*]+)\*/g).forEach((part, i) => {
    const accent = i % 2 === 1;
    const re = /(\s*)(\S+)/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(part))) {
      const space = pendingSpace || m[1].length > 0;
      pendingSpace = false;
      const piece = { text: m[2], accent };
      if (!space && groups.length > 0) groups[groups.length - 1].pieces.push(piece);
      else groups.push({ pieces: [piece], space });
    }
    if (/\s$/.test(part)) pendingSpace = true;
  });

  return groups;
}

export function Pieces({ pieces }: { pieces: Piece[] }) {
  return (
    <>
      {pieces.map((p, i) =>
        p.accent ? (
          <em key={i} className="accent">
            {p.text}
          </em>
        ) : (
          <Fragment key={i}>{p.text}</Fragment>
        ),
      )}
    </>
  );
}

const wordsContainer = (delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: delay } },
});

const wordItem: Variants = {
  hidden: { opacity: 0, y: "0.45em", filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, ease: EASE } },
};

export function WordsReveal({
  text,
  as = "h2",
  className,
  delay = 0,
}: {
  text: string;
  as?: "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}) {
  const Tag = motion[as] as typeof motion.h2;
  const groups = tokenize(text);

  return (
    <Tag
      variants={wordsContainer(delay)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      className={cn(className)}
    >
      {groups.map((g, i) => (
        <Fragment key={i}>
          {i > 0 && g.space ? " " : null}
          <motion.span variants={wordItem} className="inline-block whitespace-nowrap">
            <Pieces pieces={g.pieces} />
          </motion.span>
        </Fragment>
      ))}
    </Tag>
  );
}
