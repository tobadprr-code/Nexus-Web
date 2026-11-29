import Image from "next/image";
import { CheckCircle2, ClipboardList, FileText, ListChecks, Monitor, PenLine, Tablet as TabletIcon, UserRound, Users } from "lucide-react";
import { ADEMAS, FUNCIONES, type Funcion } from "@/lib/kine/landing";
import { CARD, H2, LEAD, SECCION, WRAP } from "./estilos";
import { Tablet, Ventana } from "./Marcos";

/** El sistema grande: la pantalla de inicio, como la ve el consultorio al abrirlo. */
export function Sistema() {
  return (
    <section id="sistema" className={`${SECCION} bg-white`}>
      <div className={WRAP}>
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className={H2}>Todo el consultorio en una pantalla</h2>
          <p className={`${LEAD} lg:pb-1`}>
            Al abrirlo ves los turnos de hoy, lo cobrado en el mes, quién te debe y qué obras sociales están por terminar sus sesiones.
          </p>
        </div>
        <Ventana className="mt-10" captura={{ src: "/kine/capturas/inicio.webp", ancho: 1600, alto: 1000, alt: "Pantalla de inicio de Nexus Kine con los turnos de hoy, las ganancias del mes, los pacientes activos y los deudores" }} />
      </div>
    </section>
  );
}

function FuncionCard({ f, className = "" }: { f: Funcion; className?: string }) {
  return (
    <article className={`group flex flex-col overflow-hidden ${CARD} ${className}`}>
      <div className="p-6 sm:p-7">
        <h3 className="font-kine-display text-xl font-bold text-kine-navy sm:text-[22px]">{f.titulo}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-kine-muted">{f.texto}</p>
      </div>
      <div className="mt-auto overflow-hidden border-t border-kine-line bg-kine-bg">
        <Image src={f.imagen.src} width={f.imagen.ancho} height={f.imagen.alto} alt={f.imagen.alt}
          sizes="(min-width: 1024px) 680px, 100vw"
          className="block h-auto w-full transition duration-500 ease-out group-hover:scale-[1.02]" />
      </div>
    </article>
  );
}

const ICONOS_ADEMAS = [UserRound, ListChecks, FileText, PenLine, ClipboardList, Users];

/** Lo que hace, con sus pantallas de verdad. */
export function Funciones() {
  const [historia, avisos, reportes, caja] = FUNCIONES;
  return (
    <section id="funciones" className={`${SECCION} bg-kine-bg`}>
      <div className={WRAP}>
        <h2 className={`${H2} max-w-2xl`}>Hecho para cómo trabaja un kinesiólogo</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <FuncionCard f={historia} className="lg:col-span-7" />
          <FuncionCard f={avisos} className="lg:col-span-5" />
          <FuncionCard f={reportes} className="lg:col-span-5" />
          <FuncionCard f={caja} className="lg:col-span-7" />
        </div>
        <div className={`mt-5 p-6 sm:p-7 ${CARD}`}>
          <h3 className="font-kine-display text-xl font-bold text-kine-navy">Y además</h3>
          <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {ADEMAS.map((a, i) => {
              const Icon = ICONOS_ADEMAS[i];
              return (
                <li key={a.titulo} className="flex gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kine-primary/10 text-kine-primary">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-kine-navy">{a.titulo}</p>
                    <p className="text-[15px] leading-relaxed text-kine-muted">{a.texto}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

const EQUIPOS = [
  {
    Icon: Monitor,
    titulo: "En la compu",
    requisito: "Windows 10 u 11",
    puntos: ["Se instala como cualquier programa", "Arranca solo al prender la compu", "Copia de seguridad todos los días a las 16"],
  },
  {
    Icon: TabletIcon,
    titulo: "En la tablet",
    requisito: "Android 9 o más nuevo, 64 bits",
    puntos: ["Funciona sola, con su propia base", "La llevás de box en box", "Bajás o restaurás la copia desde la tablet"],
  },
] as const;

/** Compu y tablet. */
export function Equipos() {
  return (
    <section id="equipos" className={`${SECCION} bg-white`}>
      <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14`}>
        <div>
          <h2 className={H2}>En la compu o en la tablet</h2>
          <p className={`mt-4 ${LEAD}`}>Es el mismo sistema, con las mismas pantallas. Elegís dónde usarlo, o usás los dos.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {EQUIPOS.map(({ Icon, titulo, requisito, puntos }) => (
              <div key={titulo} className={`p-5 ${CARD}`}>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-kine-primary/10 text-kine-primary"><Icon aria-hidden className="h-6 w-6" /></span>
                  <div>
                    <h3 className="font-kine-display text-lg font-bold text-kine-navy">{titulo}</h3>
                    <p className="text-sm text-kine-muted">{requisito}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2">
                  {puntos.map((p) => (
                    <li key={p} className="flex gap-2 text-[15px] text-kine-text">
                      <CheckCircle2 aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-kine-primary" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <Tablet captura={{ src: "/kine/capturas/tablet-agenda.webp", ancho: 1280, alto: 800, alt: "Nexus Kine en una tablet, con la agenda de la semana" }} />
      </div>
    </section>
  );
}
