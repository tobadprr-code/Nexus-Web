import { Car, Dumbbell, HeartPulse, TreePine, Wallet, Wrench, type LucideIcon } from "lucide-react";
import type { ProjectCopy } from "./i18n/types";

/** Estado visual del proyecto: define el color del puntito del chip de estado. */
export type Tone = "live" | "demo" | "wip" | "personal" | "soon";

export type ProjectKind = "web" | "product" | "demo";

/**
 * Parte "no traducible" de cada proyecto: ícono, tecnologías, imágenes y link.
 * El texto (nombre, descripción, etc.) vive en lib/i18n/{es,en,pt}.ts.
 */
export type ProjectMeta = {
  icon: LucideIcon;
  tone: Tone;
  tech: string[];
  /** Link al sitio en vivo (opcional). */
  link?: string;
  /** Texto de la barra del navegador en el mockup (dominio o nombre del sistema). */
  frameLabel?: string;
  /**
   * Imagen principal. Si existe, el proyecto se muestra como "destacado"
   * (fila grande con captura). `pan: true` = captura larga que se recorre sola.
   */
  cover?: { src: string; width: number; height: number; pan?: boolean };
  /** Captura en celular (se muestra dentro de un teléfono sobre la principal). */
  mobile?: string;
  /** Segunda captura de escritorio (ej. login), superpuesta a la principal. */
  secondary?: { src: string; width: number; height: number };
  /** Imágenes del carrusel dentro del modal de detalle. */
  gallery: string[];
};

export type Project = ProjectCopy & ProjectMeta & { badge: string; kind: ProjectKind };

// IMPORTANTE: el orden de cada lista tiene que coincidir con el orden de
// `products.items`, `nexusWebs.items` y `webDemos.items` en los archivos de idioma.

// Orden: Nexus Gym, Nexus Kine, Nexus Repair, Nexus Finance
export const PRODUCTS_META: ProjectMeta[] = [
  {
    icon: Dumbbell,
    tone: "live",
    tech: ["PHP", "MySQL", "JavaScript", "n8n", "Evolution API"],
    frameLabel: "Nexus Gym · Dashboard",
    cover: { src: "/screenshots/nexus-gym-dashboard.webp", width: 1918, height: 874 },
    secondary: { src: "/screenshots/nexus-gym-login.webp", width: 1101, height: 831 },
    gallery: ["/screenshots/nexus-gym-dashboard.webp", "/screenshots/nexus-gym-login.webp"],
  },
  {
    icon: HeartPulse,
    tone: "wip",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "WhatsApp API"],
    gallery: [],
  },
  {
    icon: Wrench,
    tone: "personal",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    gallery: [],
  },
  {
    icon: Wallet,
    tone: "soon",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    gallery: [],
  },
];

// Orden: Yasí Travel
export const WEBS_META: ProjectMeta[] = [
  {
    icon: Car,
    tone: "live",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "WhatsApp"],
    link: "https://www.yasitravel.com/",
    frameLabel: "yasitravel.com",
    cover: { src: "/screenshots/yasi-travel-tall.webp", width: 1200, height: 2558, pan: true },
    mobile: "/screenshots/yasi-travel-mobile.webp",
    gallery: ["/screenshots/yasi-travel-hero.webp"],
  },
];

// Orden: CabañasWeb
// Son demos de NEXUS Dev para ofrecer, no proyectos entregados a clientes.
export const DEMOS_META: ProjectMeta[] = [
  {
    icon: TreePine,
    tone: "demo",
    tech: ["HTML/CSS", "JavaScript", "WhatsApp API"],
    link: "https://caba-aswebs.vercel.app/",
    frameLabel: "caba-aswebs.vercel.app",
    cover: { src: "/screenshots/cabanas-web-tall.webp", width: 1200, height: 2177, pan: true },
    mobile: "/screenshots/cabanas-web-mobile.webp",
    gallery: ["/screenshots/cabanas-web-hero.webp"],
  },
];

export const TONE_DOT: Record<Tone, string> = {
  live: "bg-brand",
  demo: "bg-sky-400",
  wip: "bg-amber-400",
  personal: "bg-violet-400",
  soon: "bg-ink-dim",
};
