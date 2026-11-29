import type { Metadata } from "next";
import { Cierre, Datos, Empezar, Preguntas, Precio } from "@/components/kine/landing/Cierre";
import { Hero } from "@/components/kine/landing/Hero";
import { Nav } from "@/components/kine/landing/Nav";
import { Equipos, Funciones, Sistema } from "@/components/kine/landing/Producto";

export const metadata: Metadata = {
  title: { absolute: "Nexus Kine · Sistema para consultorios de kinesiología y quiropraxia" },
  description:
    "Turnos, historia clínica, ejercicios y cobros en un solo lugar. Anda en la compu y en la tablet del consultorio, aunque se corte internet. Probalo sin cargo.",
  alternates: { canonical: "/kine" },
  openGraph: {
    title: "Nexus Kine · Sistema para consultorios de kinesiología y quiropraxia",
    description: "Turnos, historia clínica, ejercicios y cobros en un solo lugar, en la compu y en la tablet.",
    images: [{ url: "/kine/capturas/agenda.webp", width: 1600, height: 1000, alt: "Agenda de Nexus Kine" }],
    locale: "es_AR",
    type: "website",
  },
};

// Orden: qué es → el sistema grande → qué hace → dónde anda → cómo se empieza → los datos → precio → dudas → cierre.
export default function KinePage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Sistema />
        <Funciones />
        <Equipos />
        <Empezar />
        <Datos />
        <Precio />
        <Preguntas />
      </main>
      <Cierre />
    </>
  );
}
