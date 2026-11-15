export const SITE_URL = "https://nexusdev.com.ar";

export const WHATSAPP_NUMBER = "5493757644169";
export const WHATSAPP_DISPLAY = "+54 9 3757 64-4169";

/** Arma un link de WhatsApp con el mensaje ya escrito. */
export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const EMAIL = "tobadprr@gmail.com";
export const GITHUB_URL = "https://github.com/tobadprr-code";
export const LOCATION = "Wanda, Misiones, Argentina · Triple Frontera";

/** IDs de las secciones: los usan el navbar, el footer y los links internos. */
export const SECTIONS = {
  top: "top",
  services: "servicios",
  projects: "proyectos",
  process: "proceso",
  about: "nosotros",
  faq: "preguntas",
  contact: "contacto",
} as const;
