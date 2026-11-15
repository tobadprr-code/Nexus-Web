import { cn } from "@/lib/cn";
import { Reveal, WordsReveal } from "./Reveal";
import SlashMark from "./SlashMark";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("eyebrow", className)}>
      <SlashMark className="h-2.5 w-auto" />
      {children}
    </span>
  );
}

/** Encabezado estándar de sección: etiqueta + título (con *destacado*) + bajada. */
export default function SectionHeading({
  tag,
  title,
  subtitle,
  align = "left",
  className,
}: {
  tag: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal y={12}>
        <Eyebrow>{tag}</Eyebrow>
      </Reveal>
      <WordsReveal
        text={title}
        className="mt-5 text-[2.35rem] font-medium leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.6rem]"
      />
      {subtitle ? (
        <Reveal delay={0.15} y={14}>
          <p className={cn("mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted", align === "center" && "mx-auto")}>
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
