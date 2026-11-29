import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";

// Las mismas letras que el sistema: Poppins para títulos, Inter para el texto.
const display = Poppins({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-kine-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-kine", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Nexus Kine · Sistema para kinesiología y quiropraxia",
    template: "%s · Nexus Kine",
  },
  description:
    "Agenda, historia clínica, ejercicios, cobros y copias de seguridad para tu consultorio. Funciona en la compu y en la tablet, sin depender de internet. Hecho en Misiones por NEXUS Dev.",
  icons: { icon: "/kine/logo.png", apple: "/kine/logo.png" },
};

export const viewport: Viewport = { themeColor: "#0B5FCC" };

/** Tema claro de Nexus Kine dentro de la web de NEXUS (que es oscura). */
const THEME_CSS = `
html, body { background: #F5F8FC; color-scheme: light; }
.kine-theme ::selection { background: #0B5FCC; color: #fff; }
.kine-theme :focus-visible { outline: 2px solid #0B5FCC; outline-offset: 3px; border-radius: 8px; }
@keyframes kine-sube { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes kine-aparece { from { opacity: 0; transform: translateY(28px) scale(.98); } to { opacity: 1; transform: none; } }
.kine-enter > * { animation: kine-sube .7s cubic-bezier(.22,1,.36,1) both; }
.kine-enter > *:nth-child(2) { animation-delay: .06s; }
.kine-enter > *:nth-child(3) { animation-delay: .12s; }
.kine-enter > *:nth-child(4) { animation-delay: .18s; }
.kine-enter > *:nth-child(5) { animation-delay: .24s; }
.kine-enter-visual { animation: kine-aparece .9s cubic-bezier(.22,1,.36,1) .15s both; }
@media (prefers-reduced-motion: reduce) { .kine-enter > *, .kine-enter-visual { animation: none; } }
`;

export default function KineLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`${display.variable} ${body.variable} kine-theme min-h-dvh bg-kine-bg font-kine text-kine-text antialiased`}>
      <style dangerouslySetInnerHTML={{ __html: THEME_CSS }} />
      {children}
    </div>
  );
}
