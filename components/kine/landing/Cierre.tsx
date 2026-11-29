import Link from "next/link";
import { ArrowRight, ChevronDown, CloudDownload, HardDrive, KeyRound, RefreshCcw } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl as waLink } from "@/lib/constants";
import { DATOS_SEGUROS, INCLUYE, PASOS, PREGUNTAS, WA_PRECIO, WA_PRUEBA } from "@/lib/kine/landing";
import { KineBrand } from "../ui";
import { BTN, BTN_2, BTN_CLARO, CARD, H2, LEAD, SECCION, WRAP } from "./estilos";

/** Cómo se empieza: código, instalar, activar. */
export function Empezar() {
  return (
    <section id="empezar" className={`${SECCION} bg-kine-bg`}>
      <div className={WRAP}>
        <h2 className={`${H2} max-w-2xl`}>Cómo empezás</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {PASOS.map((p, i) => (
            <li key={p.titulo} className={`p-6 sm:p-7 ${CARD}`}>
              <span className="font-kine-display text-5xl font-bold text-kine-primary/25">{i + 1}</span>
              <h3 className="mt-3 font-kine-display text-xl font-bold text-kine-navy">{p.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-kine-muted">{p.texto}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={waLink(WA_PRUEBA)} target="_blank" rel="noopener noreferrer" className={BTN}><FaWhatsapp aria-hidden className="h-5 w-5" /> Pedir la prueba sin cargo</a>
          <Link href="/kine/instalar" className={BTN_2}>Instalar con mi código <ArrowRight aria-hidden className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

const ICONOS_DATOS = [HardDrive, CloudDownload, RefreshCcw, KeyRound];

/** Los datos de los pacientes: dónde quedan y cómo se cuidan. */
export function Datos() {
  return (
    <section id="datos" className={`${SECCION} bg-kine-navy text-white`}>
      <div className={WRAP}>
        <h2 className="max-w-3xl font-kine-display text-[36px] font-bold leading-[1.1] tracking-tight sm:text-[48px] lg:text-[56px]">
          Tus pacientes, en <span className="text-kine-accent">tu consultorio</span>
        </h2>
        <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {DATOS_SEGUROS.map((d, i) => {
            const Icon = ICONOS_DATOS[i];
            return (
              <div key={d.titulo} className="flex gap-4 border-t border-white/15 pt-6">
                <Icon aria-hidden className="mt-1 h-6 w-6 shrink-0 text-kine-accent" />
                <div>
                  <h3 className="font-kine-display text-xl font-semibold">{d.titulo}</h3>
                  <p className="mt-1.5 text-[16px] leading-relaxed text-white/75">{d.texto}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Precio a consultar, con lo que incluye. */
export function Precio() {
  return (
    <section id="precio" className={`${SECCION} bg-white`}>
      <div className={`${WRAP} grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
        <div>
          <h2 className={H2}>Un abono mensual por consultorio</h2>
          <p className={`mt-4 ${LEAD}`}>Sin pagar nada antes: lo probás en tu consultorio y, si te sirve, seguís.</p>
        </div>
        <div className={`p-7 sm:p-8 ${CARD}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-kine-muted">Precio</p>
          <p className="mt-1 font-kine-display text-4xl font-bold text-kine-navy">A consultar</p>
          <p className="mt-1 text-[15px] text-kine-muted">Por mes, por consultorio. Te lo pasamos por WhatsApp.</p>
          <ul className="mt-6 space-y-3 border-t border-kine-line pt-6">
            {INCLUYE.map((item) => (
              <li key={item} className="flex gap-2.5 text-[15px] text-kine-text">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-kine-primary" /> {item}
              </li>
            ))}
          </ul>
          <a href={waLink(WA_PRECIO)} target="_blank" rel="noopener noreferrer" className={`${BTN} mt-7 w-full`}>
            <FaWhatsapp aria-hidden className="h-5 w-5" /> Consultar el precio
          </a>
        </div>
      </div>
    </section>
  );
}

/** Preguntas frecuentes. */
export function Preguntas() {
  return (
    <section id="preguntas" className={`${SECCION} bg-kine-bg`}>
      <div className={`${WRAP} max-w-[880px]`}>
        <h2 className={H2}>Preguntas frecuentes</h2>
        <div className="mt-10 space-y-3">
          {PREGUNTAS.map((p) => (
            <details key={p.q} className="group rounded-2xl border border-kine-line bg-white px-5 py-1 open:shadow-[0_2px_20px_-12px_rgba(10,42,77,0.25)]">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-kine-display text-[17px] font-semibold text-kine-navy">
                {p.q}
                <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-kine-primary transition group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-[15px] leading-relaxed text-kine-muted">{p.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Cierre y pie. */
export function Cierre() {
  return (
    <footer className="bg-kine-navy text-white">
      <div className={`${WRAP} py-20 sm:py-24`}>
        <div className="max-w-2xl">
          <h2 className="font-kine-display text-[34px] font-bold leading-[1.1] tracking-tight sm:text-[46px]">Probalo en tu consultorio</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/75">Te lo dejamos instalado y configurado, y te acompañamos el primer mes.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={waLink(WA_PRUEBA)} target="_blank" rel="noopener noreferrer" className={BTN_CLARO}><FaWhatsapp aria-hidden className="h-5 w-5 text-[#25D366]" /> Pedir la prueba sin cargo</a>
            <Link href="/kine/instalar" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-[15px] font-semibold text-white transition hover:-translate-y-px hover:border-white/70 active:translate-y-0 active:scale-[0.98]">
              Ya tengo mi código
            </Link>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="rounded-2xl bg-white px-4 py-2"><KineBrand size={28} /></div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/80" aria-label="Enlaces">
            <Link href="/kine/instalar" className="hover:text-white">Instalar</Link>
            <Link href="/kine/activar" className="hover:text-white">Activar sin internet</Link>
            <a href={waLink(WA_PRUEBA)} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
            <Link href="/" className="hover:text-white">NEXUS Dev</Link>
          </nav>
        </div>
        <p className="mt-6 text-sm text-white/55">Nexus Kine es un sistema de NEXUS Dev · Misiones, Argentina</p>
      </div>
    </footer>
  );
}
