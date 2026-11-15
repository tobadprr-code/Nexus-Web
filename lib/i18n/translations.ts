import type { Lang, Translations } from "./types";
import { es } from "./es";
import { en } from "./en";
import { pt } from "./pt";

export type { Lang, Translations, ProjectCopy, ChatLine } from "./types";

export const LANGS: { code: Lang; label: string; htmlLang: string }[] = [
  { code: "es", label: "ES", htmlLang: "es-AR" },
  { code: "en", label: "EN", htmlLang: "en" },
  { code: "pt", label: "PT", htmlLang: "pt-BR" },
];

// Cada idioma vive en su propio archivo (es.ts / en.ts / pt.ts).
// TypeScript avisa si a alguno le falta una clave respecto del tipo Translations.
export const translations: Record<Lang, Translations> = { es, en, pt };
