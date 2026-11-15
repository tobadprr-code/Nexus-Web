/**
 * Las tres franjas diagonales del isotipo de NEXUS.
 * Se usa como viñeta/separador en todo el sitio para repetir el lenguaje de la marca.
 */
export default function SlashMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 26 12" fill="currentColor" aria-hidden className={className}>
      <path d="M6 0h5L5 12H0z" />
      <path d="M13.5 0h5l-6 12h-5z" opacity="0.6" />
      <path d="M21 0h5l-6 12h-5z" opacity="0.3" />
    </svg>
  );
}
