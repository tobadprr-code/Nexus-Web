import About from "@/components/About";
import Compare from "@/components/Compare";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import IndustriesMarquee from "@/components/IndustriesMarquee";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import ScrollProgress from "@/components/ScrollProgress";
import Services from "@/components/Services";
import TechStrip from "@/components/TechStrip";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// Orden de la página: promesa → problema → qué hacemos → prueba (proyectos)
// → cómo trabajamos → quién está detrás → dudas → contacto.
export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Hero />
        <IndustriesMarquee />
        <Compare />
        <Services />
        <Projects />
        <Process />
        <TechStrip />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
