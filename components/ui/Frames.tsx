import { Lock } from "lucide-react";
import { cn } from "@/lib/cn";

/** Marco de navegador para mostrar capturas de sitios y sistemas. */
export function BrowserFrame({
  label,
  secure = false,
  children,
  className,
}: {
  label?: string;
  secure?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-white/10 bg-surface-2 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.95)]",
        className,
      )}
    >
      <div className="relative flex h-9 items-center border-b border-white/[0.07] bg-surface-3/70 px-3.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </span>
        {label ? (
          <span className="absolute left-1/2 flex max-w-[62%] -translate-x-1/2 items-center gap-1.5 rounded-md bg-void/70 px-3 py-[3px] font-mono text-[10px] text-ink-dim">
            {secure ? <Lock size={9} className="shrink-0 text-brand" aria-hidden /> : null}
            <span className="truncate">{label}</span>
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

/**
 * Marco de celular: se usa para el demo de WhatsApp y las capturas mobile.
 * `compact` es la versión chica (para superponer sobre una captura de escritorio).
 */
export function PhoneFrame({
  children,
  className,
  screenClassName,
  compact = false,
}: {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative border border-white/[0.14] bg-[#101211] shadow-[0_50px_90px_-40px_rgba(0,0,0,1)]",
        compact ? "rounded-[1.35rem] p-[4px]" : "rounded-[2.4rem] p-[6px]",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-black",
          compact ? "rounded-[1.1rem]" : "rounded-[2.05rem]",
          screenClassName,
        )}
      >
        {compact ? null : (
          <span
            aria-hidden
            className="absolute left-1/2 top-[7px] z-30 h-[15px] w-[62px] -translate-x-1/2 rounded-full bg-black"
          />
        )}
        {children}
      </div>
    </div>
  );
}
