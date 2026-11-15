import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Serif, Onest } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { EMAIL, GITHUB_URL, SITE_URL, WHATSAPP_NUMBER } from "@/lib/constants";
import { es } from "@/lib/i18n/es";

// Onest: títulos y texto. Instrument Serif (itálica): palabras destacadas.
// Geist Mono: etiquetas chicas y datos.
const sans = Onest({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const title = "NEXUS Dev — Sistemas, webs y automatización para negocios";
const description =
  "Páginas web, sistemas de gestión a medida y bots de WhatsApp con IA para PyMEs y negocios locales de Argentina. Respuesta en el día y precio fijo.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | NEXUS Dev",
  },
  description,
  keywords: [
    "desarrollo de software Argentina",
    "sistemas de gestión a medida",
    "automatización WhatsApp",
    "bot de WhatsApp para negocios",
    "páginas web para negocios",
    "software para gimnasios",
    "software para PyMEs",
    "IA para negocios",
    "NEXUS Dev",
    "Misiones",
  ],
  authors: [{ name: "Tobias Britez" }],
  creator: "NEXUS Dev",
  manifest: "/manifest.json",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "NEXUS Dev",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "NEXUS Dev — Sistemas que automatizan tu negocio" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#070808",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// Datos estructurados para Google: el negocio + las preguntas frecuentes.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: "NEXUS Dev",
      description,
      url: SITE_URL,
      image: `${SITE_URL}/og.png`,
      logo: `${SITE_URL}/icon-512.png`,
      founder: { "@type": "Person", name: "Tobias Britez" },
      areaServed: ["AR", "BR", "PY"],
      telephone: `+${WHATSAPP_NUMBER}`,
      email: EMAIL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Wanda",
        addressRegion: "Misiones",
        addressCountry: "AR",
      },
      knowsLanguage: ["es", "en", "pt"],
      sameAs: [GITHUB_URL],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: es.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="bg-void font-sans text-ink antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
