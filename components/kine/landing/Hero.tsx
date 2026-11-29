import Link from "next/link";
import { CalendarCheck, LifeBuoy, MonitorSmartphone, WifiOff } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl as waLink } from "@/lib/constants";
import { DATOS_RAPIDOS, WA_PRUEBA } from "@/lib/kine/landing";
import { BTN, BTN_2, WRAP } from "./estilos";
import { Notebook } from "./Marcos";

const ICONOS = [WifiOff, MonitorSmartphone, CalendarCheck, LifeBuoy];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-white via-white to-kine-bg pb-14 pt-28 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-16 lg:pt-24">
      <div aria-hidden className="pointer-events-none absolute -right-48 -top-48 h-[620px] w-[620px] rounded-full bg-kine-accent/15 blur-3xl" />
      <div className={`${WRAP} relative grid items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.18fr)] lg:gap-12`}>
        <div className="kine-enter">
          <p className="inline-flex items-center rounded-full bg-kine-primary/10 px-3.5 py-1.5 text-sm font-semibold text-kine-primary">
            Para kinesiólogos y quiroprácticos
          </p>
          <h1 className="mt-5 font-kine-display text-[38px] font-bold leading-[1.07] tracking-tight text-kine-navy sm:text-[50px] lg:text-[52px]">
            El sistema para tu consultorio de <span className="text-kine-primary">kinesiología</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-kine-muted">
            Turnos, historia clínica, ejercicios y cobros en un solo lugar. Anda en la compu y en la tablet del consultorio, aunque se corte internet.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={waLink(WA_PRUEBA)} target="_blank" rel="noopener noreferrer" className={BTN}>
              <FaWhatsapp aria-hidden className="h-5 w-5" /> Pedir la prueba sin cargo
            </a>
            <Link href="/kine/instalar" className={BTN_2}>Ya tengo mi código</Link>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5 md:max-w-none md:grid-cols-4 lg:max-w-lg lg:grid-cols-2">
            {DATOS_RAPIDOS.map((d, i) => {
              const Icon = ICONOS[i];
              return (
                <div key={d.titulo} className="flex items-start gap-2.5">
                  <Icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-kine-primary" />
                  <div>
                    <dt className="text-sm font-bold text-kine-navy">{d.titulo}</dt>
                    <dd className="text-sm text-kine-muted">{d.texto}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
        <div className="kine-enter-visual">
          <Notebook captura={{ src: "/kine/capturas/agenda.webp", ancho: 1600, alto: 1000, alt: "Agenda semanal de Nexus Kine con los turnos de cada día", priority: true }} />
        </div>
      </div>
    </section>
  );
}
