"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { WA_PRUEBA } from "@/lib/kine/landing";
import { KineBrand, waLink } from "../ui";
import { BTN, BTN_2 } from "./estilos";

const LINKS = [
  ["#funciones", "Funciones"],
  ["#equipos", "Compu y tablet"],
  ["#empezar", "Cómo empezar"],
  ["#precio", "Precio"],
  ["#preguntas", "Preguntas"],
] as const;

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-kine-line/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <KineBrand size={30} />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Secciones">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="text-sm font-semibold text-kine-muted transition hover:text-kine-navy">{label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/kine/instalar" className={`${BTN_2} !min-h-10 !px-4 !text-sm`}>Ya tengo mi código</Link>
          <a href={waLink(WA_PRUEBA)} target="_blank" rel="noopener noreferrer" className={`${BTN} !min-h-10 !px-4 !text-sm`}>
            <FaWhatsapp aria-hidden /> Pedir la prueba
          </a>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="menu-kine"
          aria-label={isOpen ? "Cerrar el menú" : "Abrir el menú"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-kine-navy hover:bg-kine-bg md:hidden"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {isOpen && (
        <div id="menu-kine" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-white px-5 pb-10 pt-4 md:hidden">
          <nav className="flex flex-col" aria-label="Secciones">
            {LINKS.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setIsOpen(false)}
                className="flex min-h-14 items-center border-b border-kine-line font-kine-display text-xl font-semibold text-kine-navy">{label}</a>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <a href={waLink(WA_PRUEBA)} target="_blank" rel="noopener noreferrer" className={BTN}><FaWhatsapp aria-hidden /> Pedir la prueba sin cargo</a>
            <Link href="/kine/instalar" className={BTN_2}>Ya tengo mi código</Link>
          </div>
        </div>
      )}
    </header>
  );
}
