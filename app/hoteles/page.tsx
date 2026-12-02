import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, MessageCircle, Smartphone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from "@/lib/constants";
import {
  HOTEL_FAQ,
  HOTEL_PACKAGES,
  HOTEL_PAINS,
  HOTEL_STEPS,
  HOTEL_WA_MESSAGE,
  PAYMENT_PLANS,
  type HotelPackage,
} from "@/lib/hoteles";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Tecnología para hoteles",
  description:
    "Recepcionista por WhatsApp que responde en español, portugués e inglés, sistemas de gestión e infraestructura para hoteles de Misiones. 15 días de prueba gratis.",
  alternates: { canonical: "/hoteles" },
};

const WA_URL = buildWhatsAppUrl(HOTEL_WA_MESSAGE);
const DEMO_URL = "/demo-hotel/index.html";

const QUICK_FACTS = [
  ["24/7", "atención"],
  ["ES·PT·EN", "idiomas"],
  ["15 días", "gratis"],
  ["Misiones", "soporte local"],
];

const WORKS = [
  { name: "Yasí Travel", tag: "En línea · yasitravel.com", text: "Web trilingüe para un servicio de traslados de Puerto Iguazú.", img: "/screenshots/yasi-travel-hero.webp" },
  { name: "Nexus Gym", tag: "Sistema propio", text: "Gestión para gimnasios con avisos automáticos por WhatsApp.", img: "/screenshots/nexus-gym-dashboard.webp" },
  { name: "Rodalia", tag: "App Android", text: "App para remiseros y taxistas: viajes, agenda y presupuestos en PDF.", img: null },
];

function WhatsAppButton({ label, className }: { label: string; className?: string }) {
  return (
    <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={cn("btn btn-primary", className)}>
      <FaWhatsapp size={18} aria-hidden />
      {label}
    </a>
  );
}

function PhoneDemo() {
  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <div aria-hidden className="absolute -inset-10 rounded-full bg-brand/20 blur-3xl" />
      <div className="relative rounded-[44px] border border-white/15 bg-surface-3 p-2.5 shadow-card">
        <div className="overflow-hidden rounded-[36px] bg-black">
          <iframe src={DEMO_URL} title="Demo del recepcionista de WhatsApp" className="block h-[620px] w-full" loading="lazy" />
        </div>
      </div>
      <p className="mt-4 text-center font-mono text-[11px] text-ink-dim">
        Hotel ficticio de ejemplo · escribile como si fueras un huésped
      </p>
    </div>
  );
}

function PackageCard({ pkg }: { pkg: HotelPackage }) {
  return (
    <div className={cn("card relative flex h-full flex-col p-7", pkg.featured && "border-brand/50 shadow-glow")}>
      {pkg.featured ? (
        <span className="absolute -top-3 left-7 rounded-md bg-brand px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-ink">
          Recomendado
        </span>
      ) : null}
      <span className="font-mono text-xs text-ink-dim">{pkg.number}</span>
      <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-ink">{pkg.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{pkg.pitch}</p>
      <ul className="mt-6 flex-1 space-y-2.5">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-2.5 text-[15px] text-ink/90">
            <Check size={17} className="mt-0.5 shrink-0 text-brand" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-7 border-t border-dashed border-white/10 pt-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim">{pkg.priceLabel}</span>
        <p className="mt-1">
          <span className="text-4xl font-bold tracking-[-0.03em] text-brand">{pkg.price}</span>
          <span className="text-ink-muted"> / mes</span>
        </p>
        {pkg.priceNote ? <p className="mt-1 text-sm text-ink-dim">{pkg.priceNote}</p> : null}
      </div>
    </div>
  );
}

function RodaliaLogo() {
  return (
    <div className="flex h-full items-center justify-center gap-3 bg-[radial-gradient(80%_120%_at_85%_0%,#22356b,#101F43_70%)]">
      <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden>
        <path d="M14.81,28.19 A13,13 0 1,1 33.19,28.19" fill="none" stroke="#F7B900" strokeWidth="3.5" strokeLinecap="round" />
        <g transform="translate(24 24) scale(.82) translate(-24 -24)">
          <path
            fill="#fff"
            fillRule="evenodd"
            d="M15,21.5 L17.5,21.5 L19.6,16.4 Q20.1,15.4 21.2,15.4 L26.8,15.4 Q27.9,15.4 28.4,16.4 L30.5,21.5 L33,21.5 Q35,21.5 35,23.5 L35,28.5 Q35,30 33.5,30 L32,30 L32,32 Q32,33 31,33 L29,33 Q28,33 28,32 L28,30 L20,30 L20,32 Q20,33 19,33 L17,33 Q16,33 16,32 L16,30 L14.5,30 Q13,30 13,28.5 L13,23.5 Q13,21.5 15,21.5 Z M20,21 L21.3,17.2 L26.7,17.2 L28,21 Z M16.9,25.5 m-1.6,0 a1.6,1.6 0 1,0 3.2,0 a1.6,1.6 0 1,0 -3.2,0 Z M31.1,25.5 m-1.6,0 a1.6,1.6 0 1,0 3.2,0 a1.6,1.6 0 1,0 -3.2,0 Z M21,26.4 L27,26.4 L27,27.8 L21,27.8 Z"
          />
        </g>
        <path d="M6,40 Q24,33 42,36" fill="none" stroke="#F7B900" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M12,44.5 Q27,39.5 40,41.5" fill="none" stroke="#F7B900" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div>
        <p className="text-3xl font-extrabold leading-none text-white">
          Roda<span className="text-[#F7B900]">lia</span>
        </p>
        <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#c9d3ea]">Tecnología para el transporte</p>
      </div>
    </div>
  );
}

function SectionTitle({ tag, before, accent }: { tag: string; before: string; accent: string }) {
  return (
    <Reveal>
      <Eyebrow>{tag}</Eyebrow>
      <h2 className="mt-5 text-4xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl">
        {before} <em className="accent">{accent}</em>
      </h2>
    </Reveal>
  );
}

export default function HotelesPage() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-void/80 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-sm text-ink-muted transition-colors hover:text-ink" aria-label="Volver al inicio">
            <ArrowLeft size={16} aria-hidden />
            <Image src="/logo-full-dark.png" alt="NEXUS" width={110} height={22} className="h-5 w-auto" priority />
          </Link>
          <WhatsAppButton label="Escribinos" className="btn-sm" />
        </div>
      </header>

      <main id="main-content" className="overflow-hidden">
        <section className="aurora relative pb-20 pt-14 sm:pt-20">
          <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Reveal y={12}>
                <Eyebrow>Para hoteles, posadas y cabañas</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-5 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl">
                  Tu hotel atiende, cotiza y reserva <em className="accent">solo</em>, las 24 horas.
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
                  Tecnología hecha en Misiones: más reservas directas, menos comisiones y un equipo que deja de contestar lo
                  mismo todo el día.
                </p>
              </Reveal>
              <Reveal delay={0.18} className="mt-8 flex flex-wrap gap-3">
                <WhatsAppButton label="Quiero 15 días gratis" />
                <a href="#demo" className="btn btn-secondary lg:hidden">
                  <Smartphone size={18} aria-hidden />
                  Probar la demo
                </a>
              </Reveal>
              <Reveal delay={0.24} className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
                {QUICK_FACTS.map(([big, small]) => (
                  <div key={big} className="rounded-2xl border border-white/[0.08] bg-surface/70 px-4 py-3">
                    <p className="text-lg font-semibold text-ink">{big}</p>
                    <p className="text-xs text-ink-dim">{small}</p>
                  </div>
                ))}
              </Reveal>
            </div>
            <div id="demo" className="scroll-mt-24">
              <Reveal delay={0.1}>
                <PhoneDemo />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.06] bg-surface/40 py-16">
          <div className="container-x grid gap-8 md:grid-cols-3">
            {HOTEL_PAINS.map((p) => (
              <Reveal key={p.title}>
                <MessageCircle size={22} className="text-brand" aria-hidden />
                <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-ink">{p.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="py-24">
          <div className="container-x">
            <SectionTitle tag="Paquetes" before="Elegí por dónde" accent="empezar" />
            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {HOTEL_PACKAGES.map((pkg, i) => (
                <Reveal key={pkg.name} delay={i * 0.06}>
                  <PackageCard pkg={pkg} />
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8 rounded-3xl bg-brand p-6 text-brand-ink sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-2xl font-bold tracking-[-0.03em]">15 días de prueba gratis</p>
                  <p className="mt-1 text-[15px] font-medium opacity-80">
                    Sin tarjeta ni compromiso · paquetes 1 y 2: instalación sin cargo con 3 meses mínimo · 15% off combinando 2 paquetes
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PAYMENT_PLANS.map((p) => (
                    <div key={p.name} className={cn("rounded-xl px-4 py-2.5", p.best ? "bg-brand-ink text-brand" : "bg-black/10")}>
                      <p className="font-bold">{p.name}</p>
                      <p className="text-xs font-medium opacity-80">{p.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <p className="mt-4 text-sm text-ink-dim">Valores en pesos argentinos. Precio final según el tamaño del establecimiento.</p>
          </div>
        </section>

        <section className="border-t border-white/[0.06] py-24">
          <div className="container-x">
            <SectionTitle tag="Cómo trabajamos" before="Simple y sin" accent="sorpresas" />
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {HOTEL_STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.05} className="border-t-2 border-brand pt-5">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-brand">Paso {i + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{s.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container-x">
            <SectionTitle tag="Trabajos realizados" before="Proyectos reales, hechos en" accent="Misiones" />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {WORKS.map((w, i) => (
                <Reveal key={w.name} delay={i * 0.06} className="card overflow-hidden">
                  <div className="relative h-44 border-b border-white/[0.06]">
                    {w.img ? (
                      <Image src={w.img} alt={w.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
                    ) : (
                      <RodaliaLogo />
                    )}
                  </div>
                  <div className="p-6">
                    <span className="chip">{w.tag}</span>
                    <h3 className="mt-3 text-xl font-semibold text-ink">{w.name}</h3>
                    <p className="mt-1.5 text-[15px] text-ink-muted">{w.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] py-24">
          <div className="container-x max-w-3xl">
            <Reveal>
              <Eyebrow>Preguntas frecuentes</Eyebrow>
            </Reveal>
            <div className="mt-8 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {HOTEL_FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-ink">
                    {f.q}
                    <span className="text-2xl text-brand transition-transform duration-200 group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="container-x">
            <Reveal className="card grid overflow-hidden md:grid-cols-[0.8fr_1.2fr]">
              <div className="relative aspect-[1159/1358]">
                <Image
                  src="/team/tobias-nexus.webp"
                  alt="Tobias Britez, fundador de NEXUS Dev"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink sm:text-5xl">
                  Probalo <em className="accent">15 días</em> gratis en tu hotel.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                  Soy Tobias, de NEXUS Dev. Paso por tu hotel, vemos qué te conviene y lo dejamos andando. Si no te sirve, no
                  pagás nada.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <WhatsAppButton label="Hablemos por WhatsApp" />
                  <span className="font-mono text-sm text-ink-muted">{WHATSAPP_DISPLAY}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-8">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 text-sm text-ink-dim">
          <span>NEXUS Dev · Wanda, Misiones</span>
          <Link href="/" className="transition-colors hover:text-brand">
            Ver todos los servicios →
          </Link>
        </div>
      </footer>
    </>
  );
}
